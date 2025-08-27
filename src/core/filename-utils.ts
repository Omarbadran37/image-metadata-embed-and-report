/**
 * Utility functions for manipulating filenames for metadata enhancement.
 */

/**
 * Adds a "_me" (metadata enhanced) suffix to a file path before the extension.
 * @param filePath The original file path.
 * @returns The file path with the "_me" suffix.
 */
export function addMetadataEnhancementSuffix(filePath: string): string {
  const lastDotIndex = filePath.lastIndexOf('.');
  if (lastDotIndex === -1) {
    // No extension
    return filePath + '_me';
  }

  const baseName = filePath.substring(0, lastDotIndex);
  const extension = filePath.substring(lastDotIndex);
  return `${baseName}_me${extension}`;
}

/**
 * Updates an output path with the "_me" suffix and changes the extension to .jpg if conversion happened.
 * @param originalPath The original output path.
 * @param converted A boolean indicating if the image format was converted to JPEG.
 * @returns The final, updated output path.
 */
export function updateOutputPath(originalPath: string, converted: boolean): string {
  // First, add the metadata enhancement suffix
  let finalPath = addMetadataEnhancementSuffix(originalPath);

  // Then, handle format conversion to JPG if it occurred
  if (converted) {
    const lastDotIndex = finalPath.lastIndexOf('.');
    const baseName = lastDotIndex === -1 ? finalPath : finalPath.substring(0, lastDotIndex);
    finalPath = `${baseName}.jpg`;
  }

  return finalPath;
}
