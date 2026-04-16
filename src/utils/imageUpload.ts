const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2MB

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (file.size > MAX_IMAGE_SIZE) {
      reject(new Error(`图片过大（${(file.size / 1024 / 1024).toFixed(1)}MB），最大 2MB`));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('图片读取失败'));
    reader.readAsDataURL(file);
  });
}

export function extractImageFile(dataTransfer: DataTransfer): File | null {
  const items = Array.from(dataTransfer.items ?? []);
  const imageItem = items.find((item) => item.type.startsWith('image/'));
  return imageItem?.getAsFile() ?? null;
}

export function buildImageMarkdown(dataUrl: string, alt = '图片'): string {
  return `![${alt}](${dataUrl})`;
}
