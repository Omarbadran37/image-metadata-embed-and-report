import { updateOutputPath } from '../src/core/filename-utils.js';

// Simple assertion function for testing
function assertEqual(actual: string, expected: string, message: string) {
  if (actual !== expected) {
    console.error(`❌ FAIL: ${message}`);
    console.error(`  Expected: "${expected}"`);
    console.error(`  Actual:   "${actual}"`);
    process.exit(1); // Exit with error code on failure
  }
  console.log(`✅ PASS: ${message}`);
}

console.log('🧪 Running tests for filename-utils...');

// Test cases
const testCases = [
  { input: 'image.png', converted: true, expected: 'image_me.jpg', message: 'Should convert png to jpg and add suffix' },
  { input: 'photo.jpg', converted: false, expected: 'photo_me.jpg', message: 'Should add suffix to jpg without conversion' },
  { input: 'folder/pic.png', converted: true, expected: 'folder/pic_me.jpg', message: 'Should handle paths and convert png to jpg' },
  { input: 'deep/path/screenshot.tiff', converted: true, expected: 'deep/path/screenshot_me.jpg', message: 'Should convert tiff to jpg' },
  { input: 'Supabase_Buckets_Image.png', converted: true, expected: 'Supabase_Buckets_Image_me.jpg', message: 'Should handle long names with conversion' },
  { input: 'bench_photo.jpg', converted: false, expected: 'bench_photo_me.jpg', message: 'Should handle jpg without conversion' },
  { input: 'document.webp', converted: true, expected: 'document_me.jpg', message: 'Should convert webp to jpg' },
  { input: 'file_no_extension', converted: false, expected: 'file_no_extension_me', message: 'Should handle files with no extension' },
  { input: 'complex.file.name.png', converted: true, expected: 'complex.file.name_me.jpg', message: 'Should handle multiple dots in filename' }
];

testCases.forEach(({ input, converted, expected, message }) => {
  const actual = updateOutputPath(input, converted);
  assertEqual(actual, expected, message);
});

console.log('🎉 All filename-utils tests passed!');
