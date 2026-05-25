export const IMAGE_BASE_URL = "https://fastcard-1-o23z.onrender.com/images/";

export const getImageUrl = (imagePath: string | null | undefined): string => {
  if (!imagePath) return "";
  // If it's already a full URL (http/https), a blob URL (for previews), or a data URL, return it as is
  if (
    imagePath.startsWith("http") ||
    imagePath.startsWith("blob:") ||
    imagePath.startsWith("data:")
  ) {
    return imagePath;
  }
  // Otherwise, prepend the base URL
  return `${IMAGE_BASE_URL}${imagePath}`;
};
