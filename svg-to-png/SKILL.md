# SVG to PNG - Image Conversion Skill

专业的 SVG 转 PNG 转换工具，支持批量转换、自定义尺寸、背景色控制等高级功能。

## 功能特性

- **单个/批量转换**: 支持单个文件或目录批量转换
- **自定义尺寸**: 指定输出图片的宽度和高度
- **背景色控制**: 支持透明背景或自定义背景色
- **高质量输出**: 可调节 DPI 和缩放比例
- **格式选项**: PNG-8、PNG-24、PNG-32 等多种格式
- **批量处理**: 高效处理大量 SVG 文件
- **进度显示**: 实时显示转换进度

## 前置要求

### 1. 安装 Node.js

确保已安装 Node.js (版本 14 或更高):

```bash
node --version
```

如果未安装，请从 [nodejs.org](https://nodejs.org/) 下载安装。

### 2. 安装依赖

在 skill 目录下安装必要的 npm 包:

```bash
cd ~/.config/opencode/skill/svg-to-png
npm install
```

主要依赖:
- `sharp`: 高性能图像处理库
- `svgo`: SVG 优化工具
- `glob`: 文件匹配工具

## 快速开始

### 基本用法

**转换单个 SVG 文件:**

```bash
node scripts/convert.js input.svg output.png
```

**批量转换目录中的所有 SVG:**

```bash
node scripts/convert.js ./svgs ./output
```

**指定尺寸:**

```bash
node scripts/convert.js input.svg output.png --width 1024 --height 1024
```

**添加背景色:**

```bash
node scripts/convert.js input.svg output.png --bg "#ffffff"
```

**缩放比例:**

```bash
node scripts/convert.js input.svg output.png --scale 2
```

## 命令行参数

### 必需参数

| 参数 | 说明 | 示例 |
|------|------|------|
| `<input>` | 输入 SVG 文件或目录路径 | `icon.svg` 或 `./icons/` |
| `<output>` | 输出 PNG 文件或目录路径 | `icon.png` 或 `./output/` |

### 可选参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `--width`, `-w` | 数字 | 自动 | 输出图片宽度 (px) |
| `--height`, `-h` | 数字 | 自动 | 输出图片高度 (px) |
| `--scale`, `-s` | 数字 | 1.0 | 缩放比例 |
| `--dpi`, `-d` | 数字 | 72 | 输出 DPI |
| `--bg`, `-b` | 颜色 | 透明 | 背景色 (hex, rgb, rgba) |
| `--quality`, `-q` | 数字 | 100 | 输出质量 (0-100) |
| `--format`, `-f` | 字符串 | png32 | 输出格式 (png8, png24, png32) |
| `--verbose`, `-v` | 布尔 | false | 显示详细输出 |
| `--help` | 布尔 | false | 显示帮助信息 |

## 使用场景

### 场景 1: 网站图标转换

为网站准备多种尺寸的图标:

```bash
# 16x16 favicon
node scripts/convert.js icon.svg favicon-16.png --width 16 --height 16

# 32x32 favicon
node scripts/convert.js icon.svg favicon-32.png --width 32 --height 32

# 256x256 touch icon
node scripts/convert.js icon.svg touch-icon.png --width 256 --height 256
```

### 场景 2: App 图标生成

生成 iOS 和 Android 应用图标:

```bash
# iOS 各种尺寸
node scripts/convert.js app-icon.svg ios-60.png --width 60 --height 60
node scripts/convert.js app-icon.svg ios-76.png --width 76 --height 76
node scripts/convert.js app-icon.svg ios-120.png --width 120 --height 120
node scripts/convert.js app-icon.svg ios-152.png --width 152 --height 152

# Android 各种密度
node scripts/convert.js app-icon.svg android-mdpi.png --scale 1
node scripts/convert.js app-icon.svg android-hdpi.png --scale 1.5
node scripts/convert.js app-icon.svg android-xhdpi.png --scale 2
node scripts/convert.js app-icon.svg android-xxhdpi.png --scale 3
```

### 场景 3: 批量转换设计稿

将设计师提供的 SVG 资源批量转换为 PNG:

```bash
node scripts/convert.js ./design-assets/svgs ./export --scale 2 --quality 95
```

### 场景 4: 高分辨率输出

为打印或高分辨率屏幕准备素材:

```bash
node scripts/convert.js illustration.svg output.png --scale 4 --dpi 300
```

### 场景 5: 添加白色背景

将透明 SVG 转换为带白色背景的 PNG:

```bash
node scripts/convert.js logo.svg logo-white.png --bg "#ffffff"
```

### 场景 6: 黑暗模式图标

为深色背景准备图标:

```bash
node scripts/convert.js icon-light.svg icon-dark.png --bg "#1a1a1a"
```

## 高级用法

### 1. 批量处理多尺寸

创建一个脚本来一次性生成多种尺寸:

```javascript
// scripts/generate-icons.js
const { execSync } = require('child_process');

const sizes = [16, 32, 64, 128, 256, 512];
const input = 'icon.svg';

sizes.forEach(size => {
  const output = `icon-${size}.png`;
  execSync(`node convert.js ${input} ${output} --width ${size} --height ${size}`);
  console.log(`Generated: ${output}`);
});
```

运行:

```bash
node scripts/generate-icons.js
```

### 2. 自动化构建流程

在 package.json 中添加 scripts:

```json
{
  "scripts": {
    "convert:icons": "node scripts/convert.js ./icons ./dist/icons",
    "convert:app": "node scripts/convert.js app-icon.svg ./app-icons --scale 2",
    "convert:all": "npm run convert:icons && npm run convert:app"
  }
}
```

运行:

```bash
npm run convert:all
```

### 3. 集成到 CI/CD

在 GitHub Actions 中使用:

```yaml
name: Build Icons

on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - name: Install dependencies
        run: |
          cd ~/.config/opencode/skill/svg-to-png
          npm install
      - name: Convert SVG to PNG
        run: |
          node ~/.config/opencode/skill/svg-to-png/scripts/convert.js ./icons ./output
```

## 最佳实践

### 1. 保持 SVG 矢量属性

- 使用原始 SVG 进行转换，不要先用其他工具转换
- 确保SVG文件包含正确的 viewBox
- 避免使用外部字体和依赖

### 2. 选择合适的尺寸

- **图标**: 16-512px
- **Logo**: 256-2048px
- **插画**: 1024-4096px

### 3. 文件大小优化

- 使用适当的 DPI (72 for web, 300 for print)
- 根据用途选择格式 (PNG-8 for simple icons, PNG-32 for complex graphics)
- 使用 `--quality` 参数控制压缩

### 4. 批量处理建议

- 先测试单个文件，确认效果后再批量
- 使用 `--verbose` 查看详细输出
- 大批量处理时考虑分批进行

## 故障排除

### 问题 1: "Module not found"

**原因**: 依赖未安装

**解决**:
```bash
cd ~/.config/opencode/skill/svg-to-png
npm install
```

### 问题 2: 输出图片模糊

**原因**: 缩放比例不足

**解决**:
```bash
node scripts/convert.js input.svg output.png --scale 2
# 或
node scripts/convert.js input.svg output.png --dpi 300
```

### 问题 3: 背景变黑

**原因**: SVG 中有半透明元素且未指定背景

**解决**:
```bash
node scripts/convert.js input.svg output.png --bg "#ffffff"
```

### 问题 4: 颜色不正确

**原因**: 色彩空间或配置问题

**解决**: 使用 `--format png32` 获得最佳颜色支持

### 问题 5: 转换速度慢

**原因**: 文件过大或批量处理

**解决**:
- 使用 SVGO 先优化 SVG
- 减少批量处理的文件数量
- 使用更简单的格式 (PNG-8 for simple graphics)

## 技术细节

### 工作原理

1. **读取 SVG**: 解析 SVG 文件内容
2. **SVG 优化**: 使用 SVGO 优化代码 (可选)
3. **渲染**: 使用 Sharp 将 SVG 渲染为位图
4. **转换**: 转换为 PNG 格式
5. **输出**: 保存到指定路径

### 性能优化

- 使用 Sharp 的流处理
- 并行处理批量转换
- 缓存优化后的 SVG

### 质量保证

- 支持高 DPI 输出
- 保持原始颜色精度
- 可选的透明度支持

## 依赖说明

| 包 | 版本 | 用途 |
|----|------|------|
| sharp | ^0.33.0 | 高性能图像处理 |
| svgo | ^3.0.0 | SVG 优化 |
| glob | ^10.3.0 | 文件匹配 |

## 更新日志

### v1.0.0 (2024)
- 初始版本
- 基础转换功能
- 批量处理支持
- 自定义尺寸和背景

## 贡献

欢迎提交问题和改进建议。

## 许可证

MIT License
