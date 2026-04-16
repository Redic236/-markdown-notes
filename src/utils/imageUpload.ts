const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2MB

// 允许的图片格式 + 对应的文件头 magic number
// 拒绝 SVG（可内嵌脚本）与 image/svg+xml
const IMAGE_SIGNATURES: Array<{ mime: string; magic: number[] }> = [
  { mime: 'image/png', magic: [0x89, 0x50, 0x4e, 0x47] },
  { mime: 'image/jpeg', magic: [0xff, 0xd8, 0xff] },
  { mime: 'image/gif', magic: [0x47, 0x49, 0x46, 0x38] },
  { mime: 'image/webp', magic: [0x52, 0x49, 0x46, 0x46] }, // RIFF
  { mime: 'image/bmp', magic: [0x42, 0x4d] },
];

async function detectMagicNumber(file: File): Promise<string | null> {
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  for (const { mime, magic } of IMAGE_SIGNATURES) {
    if (magic.every((byte, i) => header[i] === byte)) return mime;
  }
  return null;
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (file.size > MAX_IMAGE_SIZE) {
      reject(new Error(`图片过大（${(file.size / 1024 / 1024).toFixed(1)}MB），最大 2MB`));
      return;
    }
    detectMagicNumber(file)
      .then((verifiedMime) => {
        if (!verifiedMime) {
          reject(new Error('不支持的图片格式（仅 PNG / JPEG / GIF / WebP / BMP）'));
          return;
        }
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new Error('图片读取失败'));
        reader.readAsDataURL(file);
      })
      .catch(() => reject(new Error('图片校验失败')));
  });
}

export function extractImageFile(dataTransfer: DataTransfer): File | null {
  const items = Array.from(dataTransfer.items ?? []);
  const imageItem = items.find((item) => {
    if (item.kind !== 'file') return false;
    // 明确拒绝 SVG（可能内嵌 <script>）
    if (item.type === 'image/svg+xml') return false;
    return item.type.startsWith('image/');
  });
  return imageItem?.getAsFile() ?? null;
}

export function buildImageMarkdown(dataUrl: string, alt = '图片'): string {
  return `![${alt}](${dataUrl})`;
}
