/**
 * Utility functions for image handling
 */

/**
 * Compress an image file to reduce its size
 * @param file The image file to compress
 * @param quality The quality of the compressed image (0-1)
 * @param maxWidth The maximum width of the compressed image
 * @returns A promise that resolves to the compressed image as a base64 string
 */
export async function compressImage(
  file: File,
  quality: number = 0.8,
  maxWidth: number = 1920
): Promise<string> {
  return new Promise((resolve, reject) => {
    // Create a canvas element
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      reject(new Error('Could not get canvas context'));
      return;
    }
    
    // Create an image element to load the file
    const img = new Image();
    img.onload = () => {
      // Calculate new dimensions maintaining aspect ratio
      let { width, height } = img;
      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }
      
      // Set canvas dimensions
      canvas.width = width;
      canvas.height = height;
      
      // Draw the image on the canvas
      ctx.drawImage(img, 0, 0, width, height);
      
      // Convert to base64 with compression
      const base64 = canvas.toDataURL('image/jpeg', quality);
      resolve(base64);
    };
    
    img.onerror = () => {
      reject(new Error('Failed to load image'));
    };
    
    // Load the image
    const reader = new FileReader();
    reader.onload = (e) => {
      img.src = e.target?.result as string;
    };
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Validate an image file
 * @param file The file to validate
 * @param maxSizeMB The maximum size in MB
 * @returns An object with isValid and errorMessage properties
 */
export function validateImage(
  file: File,
  maxSizeMB: number = 50
): { isValid: boolean; errorMessage?: string } {
  // Check if file is an image
  if (!file.type.startsWith('image/')) {
    return {
      isValid: false,
      errorMessage: 'Please select an image file (JPEG, PNG, GIF, etc.)'
    };
  }
  
  // Check file size
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    return {
      isValid: false,
      errorMessage: `Image size should be less than ${maxSizeMB}MB`
    };
  }
  
  return { isValid: true };
}