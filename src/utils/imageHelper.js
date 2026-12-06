const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Validates and reads an uploaded image file, resizing large photos so
 * previews remain sharp while fitting reliably within localStorage.
 */
export function processUploadedImage(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No image file selected.'));
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      reject(new Error('Please upload a JPG, PNG, or WebP image file.'));
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      reject(new Error('Image size must be 5 MB or smaller.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      reject(new Error('Failed to read the selected image file.'));
    };

    reader.onload = () => {
      const originalDataUrl = reader.result;
      const img = new Image();

      img.onerror = () => {
        reject(new Error('The selected file could not be decoded as an image.'));
      };

      img.onload = () => {
        const maxDimension = 960;
        let { width, height } = img;

        if (width > maxDimension || height > maxDimension) {
          const ratio = Math.min(maxDimension / width, maxDimension / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({
            dataUrl: originalDataUrl,
            fileName: file.name,
            fileSizeLabel: formatBytes(file.size),
          });
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const compressedUrl = canvas.toDataURL('image/jpeg', 0.82);
        resolve({
          dataUrl: compressedUrl,
          fileName: file.name,
          fileSizeLabel: formatBytes(file.size),
        });
      };

      img.src = originalDataUrl;
    };

    reader.readAsDataURL(file);
  });
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
