const cutoutCache = new Map();

/**
 * Removes connected exterior near-white background pixels via typed-array BFS flood fill
 * from outer borders, applies a 175-220 smooth alpha ramp + 1px de-fringe pass toward
 * #0D0D0D to eliminate white halos on crimson surfaces, while preserving enclosed interior
 * whites (such as apple specular highlights and hand skin).
 *
 * @param {string} src Image URL
 * @param {number} [threshold=220] Minimum RGB floor treated as 100% transparent exterior
 * @param {{ skipSeed?: ((x: number, y: number, w: number, h: number) => boolean) | null }} [options]
 * @returns {Promise<string>} Cached object URL (or original src on error)
 */
export async function createInkCutoutDataURL(src, threshold = 220, options = {}) {
  const effectiveThreshold = Math.min(threshold, 220);
  const cacheKey = `${src}::${effectiveThreshold}`;
  if (cutoutCache.has(cacheKey)) {
    return cutoutCache.get(cacheKey);
  }

  const job = (async () => {
    try {
      const img = await loadImage(src);
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      if (!w || !h) return src;

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return src;

      ctx.drawImage(img, 0, 0, w, h);
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;
      const total = w * h;

      const visited = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      // For ch4-hand-reach: seed top, bottom, left, and lower-right edges while skipping
      // the open forearm cross-section exiting top-right so skin stays 100% opaque.
      const skipSeed =
        options.skipSeed !== undefined
          ? options.skipSeed
          : src.includes('ch4-hand-reach')
            ? (x, y, width, height) => x >= width * 0.93 && y <= height * 0.33
            : null;

      const isExteriorWhite = (idx) => {
        const p = idx * 4;
        return Math.min(data[p], data[p + 1], data[p + 2]) >= effectiveThreshold;
      };

      const enqueueIfCandidate = (x, y) => {
        if (skipSeed && skipSeed(x, y, w, h)) return;
        const idx = y * w + x;
        if (visited[idx]) return;
        if (isExteriorWhite(idx)) {
          visited[idx] = 1;
          queue[tail++] = idx;
        }
      };

      // Seed top & bottom edges
      for (let x = 0; x < w; x++) {
        enqueueIfCandidate(x, 0);
        enqueueIfCandidate(x, h - 1);
      }
      // Seed left & right edges
      for (let y = 1; y < h - 1; y++) {
        enqueueIfCandidate(0, y);
        enqueueIfCandidate(w - 1, y);
      }

      // Fast 4-connected BFS flood fill clearing connected exterior white (minRGB >= 220 -> alpha 0)
      while (head < tail) {
        const idx = queue[head++];
        const p = idx * 4;
        data[p + 3] = 0;

        const x = idx % w;
        const y = (idx - x) / w;

        if (x > 0) {
          const left = idx - 1;
          if (!visited[left] && isExteriorWhite(left)) {
            visited[left] = 1;
            queue[tail++] = left;
          }
        }
        if (x < w - 1) {
          const right = idx + 1;
          if (!visited[right] && isExteriorWhite(right)) {
            visited[right] = 1;
            queue[tail++] = right;
          }
        }
        if (y > 0) {
          const up = idx - w;
          if (!visited[up] && isExteriorWhite(up)) {
            visited[up] = 1;
            queue[tail++] = up;
          }
        }
        if (y < h - 1) {
          const down = idx + w;
          if (!visited[down] && isExteriorWhite(down)) {
            visited[down] = 1;
            queue[tail++] = down;
          }
        }
      }

      // Smooth 175..220 alpha ramp + 1px de-fringe pass on exterior ink boundaries
      const RAMP_LOW = 175;
      const RAMP_HIGH = effectiveThreshold;
      const deFringeMarks = new Uint8Array(total);

      for (let y = 1; y < h - 1; y++) {
        const row = y * w;
        for (let x = 1; x < w - 1; x++) {
          const idx = row + x;
          if (visited[idx]) continue;

          const adjTransparent =
            visited[idx - 1] ||
            visited[idx + 1] ||
            visited[idx - w] ||
            visited[idx + w] ||
            visited[idx - w - 1] ||
            visited[idx - w + 1] ||
            visited[idx + w - 1] ||
            visited[idx + w + 1];

          if (!adjTransparent) continue;

          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const minRgb = Math.min(r, g, b);
          const luma = 0.299 * r + 0.587 * g + 0.114 * b;

          if (minRgb >= RAMP_LOW) {
            const rampAlpha = Math.max(0, Math.min(1, (RAMP_HIGH - minRgb) / (RAMP_HIGH - RAMP_LOW)));
            data[p + 3] = Math.round(data[p + 3] * rampAlpha);
            deFringeMarks[idx] = 1;
          }

          // 1px de-fringe pass on boundary/semi-transparent pixels with high luminance (> 150)
          if (luma > 150) {
            data[p + 3] = Math.round(data[p + 3] * 0.4);
            // Darken RGB toward #0D0D0D (13, 13, 13) so stems/leaves show crisp ink on crimson
            data[p] = Math.round(13 + (r - 13) * 0.35);
            data[p + 1] = Math.round(13 + (g - 13) * 0.35);
            data[p + 2] = Math.round(13 + (b - 13) * 0.35);
            deFringeMarks[idx] = 1;
          }
        }
      }

      // Second 1px de-fringe pass for pixels bordering newly semi-transparent pixels
      for (let y = 1; y < h - 1; y++) {
        const row = y * w;
        for (let x = 1; x < w - 1; x++) {
          const idx = row + x;
          if (visited[idx] || deFringeMarks[idx]) continue;

          if (
            deFringeMarks[idx - 1] ||
            deFringeMarks[idx + 1] ||
            deFringeMarks[idx - w] ||
            deFringeMarks[idx + w]
          ) {
            const p = idx * 4;
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];
            const luma = 0.299 * r + 0.587 * g + 0.114 * b;
            if (luma > 150) {
              data[p + 3] = Math.round(data[p + 3] * 0.4);
              data[p] = Math.round(13 + (r - 13) * 0.42);
              data[p + 1] = Math.round(13 + (g - 13) * 0.42);
              data[p + 2] = Math.round(13 + (b - 13) * 0.42);
            }
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);

      const url = await new Promise((resolve) => {
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(URL.createObjectURL(blob));
            } else {
              resolve(canvas.toDataURL('image/png'));
            }
          },
          'image/png'
        );
      });

      return url;
    } catch {
      return src;
    }
  })();

  cutoutCache.set(cacheKey, job);
  return job;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    try {
      const resolved = new URL(src, window.location.href);
      if (resolved.origin !== window.location.origin) {
        img.crossOrigin = 'anonymous';
      }
    } catch {
      // Relative or blob URL on same origin does not require crossOrigin
    }
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
