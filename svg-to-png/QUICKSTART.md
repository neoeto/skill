# 快速入门指南

## 1. 安装依赖

```bash
cd ~/.config/opencode/skill/svg-to-png
npm install
```

## 2. 测试转换

```bash
# 测试基本转换
npm test

# 测试详细输出
npm run test:verbose

# 测试 Logo 转换
npm run test:logo

# 测试批量转换
npm run test:batch
```

## 3. 开始使用

### 转换单个文件

```bash
node scripts/convert.js your-file.svg output.png
```

### 指定尺寸

```bash
node scripts/convert.js your-file.svg output.png --width 512 --height 512
```

### 批量转换

```bash
node scripts/convert.js ./your-svgs ./output
```

### 生成多种尺寸

```bash
node scripts/generate-icons.js your-file.svg ./output 16 32 64 128 256 512
```

## 4. 常用场景

### 网站图标

```bash
# Favicon
node scripts/convert.js logo.svg favicon-16.png --width 16 --height 16
node scripts/convert.js logo.svg favicon-32.png --width 32 --height 32

# Apple Touch Icon
node scripts/convert.js logo.svg touch-icon.png --width 180 --height 180
```

### 应用图标

```bash
# 生成所有尺寸
npm run example:icons

# 或自定义尺寸
node scripts/generate-icons.js app-icon.svg ./output 72 96 144 192 384
```

### 高分辨率输出

```bash
node scripts/convert.js illustration.svg output.png --scale 4 --dpi 300
```

## 5. 查看帮助

```bash
# 查看所有选项
npm run help

# 或直接运行
node scripts/convert.js --help
```

## 6. 清理测试文件

```bash
npm run clean
```

## 下一步

- 查看 `SKILL.md` 了解完整文档
- 查看 `CONFIG.md` 了解配置示例
- 查看 `README.md` 了解更多示例

## 常见问题

### Node.js 版本过低？

确保 Node.js >= 14.0.0:

```bash
node --version
```

### 安装失败？

尝试使用国内镜像:

```bash
npm install --registry=https://registry.npmmirror.com
```

### Sharp 安装失败？

Sharp 可能需要编译，确保有编译环境:

```bash
# Windows: 安装 Visual Studio Build Tools
# macOS: 安装 Xcode Command Line Tools
# Linux: 安装 build-essential
```

或预编译二进制文件:

```bash
npm install sharp --ignore-scripts
```
