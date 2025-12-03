#!/usr/bin/env node

/**
 * Test script for Accessibility Fix Suggestion Engine
 * Made by prady
 */

const { spawn } = require('child_process');
const fs = require('fs-extra');
const path = require('path');

async function runTest() {
  console.log('🧪 Testing Accessibility Fix Suggestion Engine...\n');

  // Test 1: Basic functionality
  console.log('Test 1: Basic scan functionality');
  try {
    const result = await runCommand('node', ['cli.js', 'scan', 'https://httpbin.org/html', '--output', 'test-output.md']);
    console.log('✅ Basic scan test passed');
  } catch (error) {
    console.log('❌ Basic scan test failed:', error.message);
  }

  // Test 2: JSON output
  console.log('\nTest 2: JSON output format');
  try {
    const result = await runCommand('node', ['cli.js', 'scan', 'https://httpbin.org/html', '--output', 'test-output.json', '--format', 'json']);
    console.log('✅ JSON output test passed');
  } catch (error) {
    console.log('❌ JSON output test failed:', error.message);
  }

  // Test 3: HTML output
  console.log('\nTest 3: HTML output format');
  try {
    const result = await runCommand('node', ['cli.js', 'scan', 'https://httpbin.org/html', '--output', 'test-output.html', '--format', 'html']);
    console.log('✅ HTML output test passed');
  } catch (error) {
    console.log('❌ HTML output test failed:', error.message);
  }

  // Test 4: Checklist generation
  console.log('\nTest 4: Checklist generation');
  try {
    const result = await runCommand('node', ['cli.js', 'checklist', 'test-output.json', '--output', 'test-checklist.md']);
    console.log('✅ Checklist generation test passed');
  } catch (error) {
    console.log('❌ Checklist generation test failed:', error.message);
  }

  // Test 5: Patch generation
  console.log('\nTest 5: Patch generation');
  try {
    const result = await runCommand('node', ['cli.js', 'patch', 'test-output.json', '--output', 'test-patches.html']);
    console.log('✅ Patch generation test passed');
  } catch (error) {
    console.log('❌ Patch generation test failed:', error.message);
  }

  // Test 6: Help command
  console.log('\nTest 6: Help command');
  try {
    const result = await runCommand('node', ['cli.js', '--help']);
    if (result.includes('a11y-fix')) {
      console.log('✅ Help command test passed');
    } else {
      console.log('❌ Help command test failed: Help text not found');
    }
  } catch (error) {
    console.log('❌ Help command test failed:', error.message);
  }

  // Test 7: Version command
  console.log('\nTest 7: Version command');
  try {
    const result = await runCommand('node', ['cli.js', '--version']);
    if (result.includes('1.0.0')) {
      console.log('✅ Version command test passed');
    } else {
      console.log('❌ Version command test failed: Version not found');
    }
  } catch (error) {
    console.log('❌ Version command test failed:', error.message);
  }

  // Cleanup
  console.log('\n🧹 Cleaning up test files...');
  const testFiles = [
    'test-output.md',
    'test-output.json',
    'test-output.html',
    'test-checklist.md',
    'test-patches.html'
  ];

  testFiles.forEach(file => {
    if (fs.existsSync(file)) {
      fs.unlinkSync(file);
      console.log(`Deleted ${file}`);
    }
  });

  console.log('\n🎉 All tests completed!');
}

function runCommand(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: 'pipe' });

    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    child.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    child.on('close', (code) => {
      if (code === 0) {
        resolve(stdout);
      } else {
        reject(new Error(`Command failed with code ${code}: ${stderr}`));
      }
    });

    child.on('error', (error) => {
      reject(error);
    });
  });
}

// Run tests if this script is executed directly
if (require.main === module) {
  runTest().catch(console.error);
}

module.exports = { runTest };