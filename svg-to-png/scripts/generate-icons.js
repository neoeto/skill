#!/usr/bin/env node

/**
 * 批量生成多种尺寸的图标
 * 用法: node scripts/generate-icons.js <input.svg> <output-dir> [sizes...]
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// 默认尺寸
const defaultSizes = [16, 32, 64, 128, 256, 512];

// 获取命令行参数
const args = process.argv.slice(2);
const inputFile = args[0];
const outputDir = args[1] || './icons';

let sizes = args.slice(2);

if (sizes.length === 0) {
  sizes = defaultSizes;
}

// 验证输入
if (!inputFile) {
  console.error('❌ Error: 请指定输入的 SVG 文件');
  console.log('\n用法: node scripts/generate-icons.js <input.svg> <output-dir> [sizes...]');
  console.log('\n示例:');
  console.log('  node scripts/generate-icons.js icon.svg ./icons');
  console.log('  node scripts/generate-icons.js icon.svg ./icons 16 32 64 128');
  process.exit(1);
}

if (!fs.existsSync(inputFile)) {
  console.error(`❌ Error: 输入文件不存在: ${inputFile}`);
  process.exit(1);
}

// 创建输出目录
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log('\n🎨 批量生成图标');
console.log('========================\n');
console.log(`输入文件: ${inputFile}`);
console.log(`输出目录: ${outputDir}`);
console.log(`生成尺寸: ${sizes.join(', ')}px\n`);

// 生成每种尺寸
const scriptPath = path.join(__dirname, 'convert.js');
const results = [];

sizes.forEach(size => {
  try {
    const basename = path.basename(inputFile, '.svg');
    const outputFile = path.join(outputDir, `${basename}-${size}.png`);

    console.log(`生成 ${size}x${size}...`);

    execSync(`node "${scriptPath}" "${inputFile}" "${outputFile}" --width ${size} --height ${size}`, {
      stdio: 'inherit'
    });

    results.push({ size, success: true, file: outputFile });
  } catch (err) {
    console.error(`  ❌ 失败: ${err.message}`);
    results.push({ size, success: false, error: err.message });
  }
});

// 总结
console.log('\n' + '='.repeat(50));
console.log('📊 生成结果:');
console.log('='.repeat(50));

results.forEach(result => {
  if (result.success) {
    console.log(`  ✅ ${result.size}x${result.size} → ${path.basename(result.file)}`);
  } else {
    console.log(`  ❌ ${result.size}x${result.size} → ${result.error}`);
  }
});

const successCount = results.filter(r => r.success).length;
console.log('\n总计:', `${successCount}/${results.length} 成功\n');

process.exit(successCount === results.length ? 0 : 1);
