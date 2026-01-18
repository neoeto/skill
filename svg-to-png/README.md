# SVG 转 PNG 转换工具

这是一个专业的 SVG 到 PNG 转换工具，支持批量转换、自定义尺寸、背景色控制等高级功能。

## 快速开始

### 1. 安装依赖

```bash
cd ~/.config/opencode/skill/svg-to-png
npm install
```

### 2. 基本使用

**转换单个文件:**

```bash
node scripts/convert.js input.svg output.png
```

**批量转换:**

```bash
node scripts/convert.js ./svgs ./output
```

**指定尺寸:**

```bash
node scripts/convert.js input.svg output.png --width 512 --height 512
```

**添加背景色:**

```bash
node scripts/convert.js input.svg output.png --bg "#ffffff"
```

**缩放比例:**

```bash
node scripts/convert.js input.svg output.png --scale 2
```

## 命令行选项

```
用法: node scripts/convert.js <input> <output> [选项]

选项:
  -w, --width <number>    输出宽度 (px)
  -h, --height <number>   输出高度 (px)
  -s, --scale <number>    缩放比例 (默认: 1.0)
  -d, --dpi <number>      输出 DPI (默认: 72)
  -b, --bg <color>        背景色 (hex, rgb, rgba)
  -q, --quality <number>  输出质量 0-100 (默认: 100)
  -f, --format <format>   输出格式 png8/png24/png32 (默认: png32)
  -v, --verbose           显示详细输出
  --help                  显示帮助信息
```

## 使用示例

### 生成网站图标

```bash
# Favicon 16x16
node scripts/convert.js icon.svg favicon-16.png --width 16 --height 16

# Favicon 32x32
node scripts/convert.js icon.svg favicon-32.png --width 32 --height 32

# Apple Touch Icon 180x180
node scripts/convert.js icon.svg touch-icon.png --width 180 --height 180
```

### 生成应用图标

```bash
# iOS
node scripts/convert.js app-icon.svg ios-60.png --width 60 --height 60
node scripts/convert.js app-icon.svg ios-76.png --width 76 --height 76
node scripts/convert.js app-icon.svg ios-120.png --width 120 --height 120

# Android (使用缩放)
node scripts/convert.js app-icon.svg android-mdpi.png --scale 1
node scripts/convert.js app-icon.svg android-hdpi.png --scale 1.5
node scripts/convert.js app-icon.svg android-xhdpi.png --scale 2
node scripts/convert.js app-icon.svg android-xxhdpi.png --scale 3
```

### 批量转换设计稿

```bash
node scripts/convert.js ./design-assets/svgs ./export --scale 2 --quality 95
```

### 高分辨率输出

```bash
node scripts/convert.js illustration.svg output.png --scale 4 --dpi 300
```

### 添加白色背景

```bash
node scripts/convert.js logo.svg logo-white.png --bg "#ffffff"
```

## 常见问题

### Q: 提示 "Module not found"？

A: 需要先安装依赖:

```bash
cd ~/.config/opencode/skill/svg-to-png
npm install
```

### Q: 输出图片模糊？

A: 增加缩放比例或 DPI:

```bash
node scripts/convert.js input.svg output.png --scale 2
# 或
node scripts/convert.js input.svg output.png --dpi 300
```

### Q: 背景变成黑色？

A: 指定背景色:

```bash
node scripts/convert.js input.svg output.png --bg "#ffffff"
```

## 技术细节

- **图像处理**: 使用 Sharp 库，高性能
- **SVG 优化**: 可选的 SVGO 优化
- **批量处理**: 高效处理大量文件
- **质量控制**: 支持多格式 PNG 输出

## 依赖

- sharp: ^0.33.0 - 高性能图像处理
- commander: ^11.1.0 - 命令行参数解析
- glob: ^10.3.10 - 文件匹配

## 许可证

MIT License
