#!/usr/bin/env node

/**
 * COMPLETE AUTOMATED TRANSLATION WORKFLOW
 * 
 * This is the MASTER SCRIPT that runs the entire translation pipeline:
 * 
 * 1. Extract ALL hardcoded strings from components
 * 2. Update English translation files
 * 3. Auto-translate to all languages (fr, es, ar)
 * 4. Sync everything to Sanity CMS
 * 5. Generate report
 * 
 * Run this ONE command and everything happens automatically!
 */

import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

const STEPS = [
  {
    name: 'Extract Strings',
    description: 'Scan all components for hardcoded strings',
    command: 'node scripts/auto-extract-all-strings.js'
  },
  {
    name: 'Auto-Translate',
    description: 'Translate to French, Spanish, and Arabic',
    command: 'node scripts/auto-translate-languages.js'
  },
  {
    name: 'Sync to Sanity',
    description: 'Upload all translations to CMS',
    command: 'node scripts/sync-all-to-sanity.js'
  }
];

/**
 * Execute a step
 */
async function executeStep(step, index) {
  console.log('\n\n╔═══════════════════════════════════════════════════════════╗');
  console.log(`║  STEP ${index + 1}/${STEPS.length}: ${step.name.toUpperCase().padEnd(48)} ║`);
  console.log('╚═══════════════════════════════════════════════════════════╝\n');
  console.log(`📝 ${step.description}\n`);
  
  try {
    const { stdout, stderr } = await execAsync(step.command);
    
    if (stdout) console.log(stdout);
    if (stderr) console.error(stderr);
    
    console.log(`\n✅ ${step.name} completed successfully`);
    return true;
    
  } catch (error) {
    console.error(`\n❌ ${step.name} failed:`, error.message);
    if (error.stdout) console.log(error.stdout);
    if (error.stderr) console.error(error.stderr);
    return false;
  }
}

/**
 * Main workflow
 */
async function main() {
  const startTime = Date.now();
  
  console.log('\n');
  console.log('╔════════════════════════════════════════════════════════════════════╗');
  console.log('║                                                                    ║');
  console.log('║          🌍  AUTOMATED TRANSLATION WORKFLOW  🌍                   ║');
  console.log('║                                                                    ║');
  console.log('║  This will automatically:                                          ║');
  console.log('║  • Extract ALL hardcoded strings                                   ║');
  console.log('║  • Translate to French, Spanish & Arabic                          ║');
  console.log('║  • Sync to Sanity CMS                                             ║');
  console.log('║                                                                    ║');
  console.log('╚════════════════════════════════════════════════════════════════════╝\n');
  
  const results = [];
  
  for (let i = 0; i < STEPS.length; i++) {
    const success = await executeStep(STEPS[i], i);
    results.push({ step: STEPS[i].name, success });
    
    if (!success) {
      console.log('\n⚠️  Workflow stopped due to error');
      break;
    }
  }
  
  // Final report
  const duration = ((Date.now() - startTime) / 1000).toFixed(1);
  const successCount = results.filter(r => r.success).length;
  
  console.log('\n\n');
  console.log('╔════════════════════════════════════════════════════════════════════╗');
  console.log('║                         WORKFLOW SUMMARY                           ║');
  console.log('╚════════════════════════════════════════════════════════════════════╝\n');
  
  results.forEach(({ step, success }) => {
    console.log(`  ${success ? '✅' : '❌'} ${step}`);
  });
  
  console.log(`\n⏱️  Duration: ${duration}s`);
  console.log(`📊 Success: ${successCount}/${STEPS.length} steps completed\n`);
  
  if (successCount === STEPS.length) {
    console.log('╔════════════════════════════════════════════════════════════════════╗');
    console.log('║                                                                    ║');
    console.log('║                    🎉  WORKFLOW COMPLETE!  🎉                     ║');
    console.log('║                                                                    ║');
    console.log('║  All translations are now:                                         ║');
    console.log('║  ✓ Extracted from components                                       ║');
    console.log('║  ✓ Translated to all languages                                     ║');
    console.log('║  ✓ Synced to Sanity CMS                                           ║');
    console.log('║                                                                    ║');
    console.log('║  Next steps:                                                       ║');
    console.log('║  1. Review translations in public/locales/                         ║');
    console.log('║  2. Test language switching in browser                             ║');
    console.log('║  3. Deploy to production                                           ║');
    console.log('║                                                                    ║');
    console.log('╚════════════════════════════════════════════════════════════════════╝\n');
  } else {
    console.log('❌ Workflow incomplete - please review errors above\n');
    process.exit(1);
  }
}

main().catch(error => {
  console.error('\n❌ Fatal error:', error);
  process.exit(1);
});
