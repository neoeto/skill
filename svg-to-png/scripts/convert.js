#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { glob } = require('glob');
const { Command } = require('commander');

const program = new Command();

program
  .name('svg-to-png')
  .description('Convert SVG files to PNG with advanced options')
  .version('1.0.0')
  .argument('<input>', 'Input SVG file or directory')
  .argument('<output>', 'Output PNG file or directory')
  .option('-w, --width <number>', 'Output width in pixels')
  .option('-h, --height <number>', 'Output height in pixels')
  .option('-s, --scale <number>', 'Scale factor', '1.0')
  .option('-d, --dpi <number>', 'Output DPI', '72')
  .option('-b, --bg <color>', 'Background color (hex, rgb, rgba)')
  .option('-q, --quality <number>', 'Output quality (0-100)', '100')
  .option('-f, --format <format>', 'Output format (png8, png24, png32)', 'png32')
  .option('-v, --verbose', 'Show detailed output', false)
  .parse(process.argv);

const options = program.opts();
const input = program.args[0];
const output = program.args[1];

// Helper functions
function log(message, verbose = false) {
  if (verbose || !options.verbose) {
    console.log(message);
  }
}

function error(message) {
  console.error(`\x1b[31mError:\x1b[0m ${message}`);
  process.exit(1);
}

function parseColor(color) {
  if (!color) return undefined;

  // Handle hex colors
  if (color.startsWith('#')) {
    return color;
  }

  // Handle rgb/rgba
  if (color.startsWith('rgb')) {
    return color;
  }

  // Handle named colors
  const colorMap = {
    'white': '#ffffff',
    'black': '#000000',
    'red': '#ff0000',
    'green': '#00ff00',
    'blue': '#0000ff',
    'transparent': 'transparent',
  };

  return colorMap[color.toLowerCase()] || undefined;
}

function getFiles(input) {
  const inputPath = path.resolve(input);

  if (!fs.existsSync(inputPath)) {
    error(`Input path does not exist: ${input}`);
  }

  const stat = fs.statSync(inputPath);

  if (stat.isFile()) {
    if (!inputPath.toLowerCase().endsWith('.svg')) {
      error(`Input file must be an SVG: ${input}`);
    }
    return [inputPath];
  }

  if (stat.isDirectory()) {
    const files = glob.sync(path.join(inputPath, '*.svg'));
    if (files.length === 0) {
      error(`No SVG files found in directory: ${input}`);
    }
    return files;
  }

  error(`Invalid input path: ${input}`);
}

function getOutputPath(inputFile, outputDir) {
  const outputStat = fs.existsSync(outputDir) ? fs.statSync(outputDir) : null;

  if (outputStat && outputStat.isDirectory()) {
    const basename = path.basename(inputFile, '.svg');
    return path.join(outputDir, `${basename}.png`);
  }

  return outputDir;
}

async function convertFile(inputFile, outputFile) {
  try {
    log(`Converting: ${path.basename(inputFile)}`, options.verbose);

    const pipeline = sharp(inputFile);

    // Parse options
    const width = options.width ? parseInt(options.width) : undefined;
    const height = options.height ? parseInt(options.height) : undefined;
    const scale = parseFloat(options.scale);
    const dpi = parseInt(options.dpi);
    const bgColor = parseColor(options.bg);
    const quality = parseInt(options.quality);
    const format = options.format;

    // Apply scale
    if (scale !== 1.0) {
      pipeline.metadata().then(metadata => {
        const newWidth = Math.round(metadata.width * scale);
        const newHeight = Math.round(metadata.height * scale);
        return pipeline.resize(newWidth, newHeight);
      });
    }

    // Apply custom dimensions
    if (width || height) {
      pipeline.resize(width, height, {
        fit: 'inside',
        withoutEnlargement: false
      });
    }

    // Apply background
    if (bgColor && bgColor !== 'transparent') {
      pipeline.flatten({ background: bgColor });
    }

    // Set metadata
    pipeline.withMetadata({ density: dpi });

    // Output options
    const outputOptions = {
      compressionLevel: 9,
      adaptiveFiltering: true,
      quality: quality
    };

    if (format === 'png8') {
      pipeline.png({ ...outputOptions, palette: true });
    } else if (format === 'png24') {
      pipeline.png({ ...outputOptions, palette: false });
    } else {
      pipeline.png(outputOptions);
    }

    // Create output directory if needed
    const outputDir = path.dirname(outputFile);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    await pipeline.toFile(outputFile);

    log(`✓ Created: ${path.basename(outputFile)}`, options.verbose);

    return { success: true, input: inputFile, output: outputFile };
  } catch (err) {
    log(`✗ Failed: ${path.basename(inputFile)} - ${err.message}`, options.verbose);
    return { success: false, input: inputFile, error: err.message };
  }
}

async function main() {
  try {
    log('\n🎨 SVG to PNG Converter');
    log('========================\n');

    const inputPath = path.resolve(input);
    const outputPath = path.resolve(output);

    // Get input files
    const files = getFiles(inputPath);
    log(`Found ${files.length} SVG file(s) to convert\n`);

    // Process each file
    const results = [];
    let successCount = 0;
    let failCount = 0;

    for (const file of files) {
      const outputFile = getOutputPath(file, outputPath);

      if (options.verbose) {
        log(`Input:  ${file}`);
        log(`Output: ${outputFile}`);
        log(`Options: width=${options.width || 'auto'}, height=${options.height || 'auto'}, scale=${options.scale}, dpi=${options.dpi}, bg=${options.bg || 'transparent'}\n`);
      }

      const result = await convertFile(file, outputFile);
      results.push(result);

      if (result.success) {
        successCount++;
      } else {
        failCount++;
      }
    }

    // Summary
    log('\n' + '='.repeat(50));
    log(`📊 Summary:`);
    log(`   ✅ Success: ${successCount}`);
    if (failCount > 0) {
      log(`   ❌ Failed:  ${failCount}`);
    }
    log(`   📁 Total:   ${files.length}`);
    log('='.repeat(50) + '\n');

    if (failCount > 0) {
      log('Failed conversions:', true);
      results
        .filter(r => !r.success)
        .forEach(r => {
          log(`  - ${path.basename(r.input)}: ${r.error}`);
        });
      process.exit(1);
    }

    process.exit(0);
  } catch (err) {
    error(err.message);
  }
}

main();
