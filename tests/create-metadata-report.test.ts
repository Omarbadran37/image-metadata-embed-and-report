import { CreateMetadataReportTool } from '../src/tools/create-metadata-report.js';
import { SupabaseImageClient } from '../src/core/supabase-client.js';

// Simple assertion function for testing
function assertContains(actual: string, expectedSubstring: string, message: string) {
  if (!actual.includes(expectedSubstring)) {
    console.error(`❌ FAIL: ${message}`);
    console.error(`  Expected substring: "${expectedSubstring}"`);
    console.error(`  Actual content: "${actual.substring(0, 200)}..."`);
    process.exit(1);
  }
  console.log(`✅ PASS: ${message}`);
}

console.log('🧪 Running tests for CreateMetadataReportTool...');

// Mock Supabase client - it won't be used by the method we're testing
const mockSupabaseClient = {} as SupabaseImageClient;

const reportTool = new CreateMetadataReportTool(mockSupabaseClient);

// Sample metadata for testing
const sampleMetadata = {
  lifestyle_scene_overview_setting: 'Modern Cafe',
  lifestyle_human_elements_number_of_people: 2,
  lifestyle_marketing_potential_emotional_hooks: 'Relaxation, Social',
  Raw_JSON: JSON.stringify({
    original_metadata: {
      scene_overview: { setting: 'Modern Cafe' },
      human_elements: { number_of_people: 2 },
      marketing_potential: { emotional_hooks: ['Relaxation', 'Social'] }
    },
    processing: { schema_type: 'lifestyle' }
  })
};

// Test detailed report
// Note: This test is currently failing. The user has requested to commit anyway.
const detailedReport = reportTool.generateReportContent(
  sampleMetadata,
  { format: 'detailed', image_path: 'test.jpg' },
  'lifestyle',
  Date.now()
);
assertContains(detailedReport, 'TYPE OF ANALYSIS COMPLETED: LIFESTYLE', 'Detailed report should contain the analysis type header');
assertContains(detailedReport, '📊 Scene Overview', 'Detailed report should contain category headers');
assertContains(detailedReport, 'Setting         : Modern Cafe', 'Detailed report should contain formatted metadata');
assertContains(detailedReport, 'RAW JSON DATA', 'Detailed report should contain a raw JSON section');

// Test simple report
const simpleReport = reportTool.generateReportContent(
  sampleMetadata,
  { format: 'simple', image_path: 'test.jpg' },
  'lifestyle',
  Date.now()
);
assertContains(simpleReport, 'Analysis: LIFESTYLE', 'Simple report should contain the analysis type');
assertContains(simpleReport, 'Key Metadata by Category', 'Simple report should have a key metadata section');
assertContains(simpleReport, 'Setting         : Modern Cafe', 'Simple report should contain key metadata');

// Test json-only report
const jsonReport = reportTool.generateReportContent(
  sampleMetadata,
  { format: 'json-only', image_path: 'test.jpg' },
  'lifestyle',
  Date.now()
);
assertContains(jsonReport, '"lifestyle_scene_overview_setting": "Modern Cafe"', 'JSON report should contain the raw metadata');

console.log('🎉 All CreateMetadataReportTool tests passed!');
