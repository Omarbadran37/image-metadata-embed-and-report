import { XMPProcessor } from '../src/core/xmp-processor.js';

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

console.log('🧪 Running tests for XMPProcessor...');

const xmpProcessor = new XMPProcessor();

// Test cases for beautifyFieldName
const testCases = [
  { input: 'lifestyle_scene_overview_setting', expected: 'Setting', message: 'Should remove schema and category prefix' },
  { input: 'product_physical_characteristics_primary_color', expected: 'Primary Color', message: 'Should handle long keys and convert to title case' },
  { input: 'orbit_human_elements_number_of_people', expected: 'Number Of People', message: 'Should correctly handle special compound terms' },
  { input: 'marketing_potential_emotional_hooks', expected: 'Emotional Hooks', message: 'Should handle marketing potential fields' },
  { input: 'product_identification_product_type', expected: 'Product Type', message: 'Should handle product identification fields' },
  { input: 'simple_key', expected: 'Simple Key', message: 'Should just convert snake_case to Title Case for simple keys' },
  { input: 'lifestyle_marketing_potential_emotional_hooks', expected: 'Emotional Hooks', message: 'Should strip multiple prefixes' }
];

testCases.forEach(({ input, expected, message }) => {
  const actual = xmpProcessor.beautifyFieldName(input);
  assertEqual(actual, expected, message);
});

console.log('🎉 All XMPProcessor tests passed!');
