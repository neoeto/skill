# 配置文件示例

# SVG 到 PNG 转换配置
# 使用方法: 在 package.json 中使用这些配置，或创建自己的脚本

## 单个转换配置示例

```json
{
  "name": "convert-icon",
  "script": "node scripts/convert.js icon.svg icon.png --width 512 --height 512"
}
```

## 批量转换配置示例

```json
{
  "name": "convert-all-icons",
  "script": "node scripts/convert.js ./assets/svgs ./dist/icons --scale 2 --quality 95"
}
```

## 网站图标生成配置

```json
{
  "scripts": {
    "icons:favicon-16": "node scripts/convert.js favicon.svg favicon-16.png --width 16 --height 16",
    "icons:favicon-32": "node scripts/convert.js favicon.svg favicon-32.png --width 32 --height 32",
    "icons:touch": "node scripts/convert.js favicon.svg touch-icon.png --width 180 --height 180",
    "icons:all": "npm run icons:favicon-16 && npm run icons:favicon-32 && npm run icons:touch"
  }
}
```

## iOS 应用图标配置

```json
{
  "scripts": {
    "ios:icon-60": "node scripts/convert.js app-icon.svg ios-60.png --width 60 --height 60",
    "ios:icon-76": "node scripts/convert.js app-icon.svg ios-76.png --width 76 --height 76",
    "ios:icon-120": "node scripts/convert.js app-icon.svg ios-120.png --width 120 --height 120",
    "ios:icon-152": "node scripts/convert.js app-icon.svg ios-152.png --width 152 --height 152",
    "ios:icon-180": "node scripts/convert.js app-icon.svg ios-180.png --width 180 --height 180",
    "ios:all": "npm run ios:icon-60 && npm run ios:icon-76 && npm run ios:icon-120 && npm run ios:icon-152 && npm run ios:icon-180"
  }
}
```

## Android 应用图标配置

```json
{
  "scripts": {
    "android:mdpi": "node scripts/convert.js app-icon.svg android-mdpi.png --scale 1",
    "android:hdpi": "node scripts/convert.js app-icon.svg android-hdpi.png --scale 1.5",
    "android:xhdpi": "node scripts/convert.js app-icon.svg android-xhdpi.png --scale 2",
    "android:xxhdpi": "node scripts/convert.js app-icon.svg android-xxhdpi.png --scale 3",
    "android:xxxhdpi": "node scripts/convert.js app-icon.svg android-xxxhdpi.png --scale 4",
    "android:all": "npm run android:mdpi && npm run android:hdpi && npm run android:xhdpi && npm run android:xxhdpi && npm run android:xxxhdpi"
  }
}
```

## 高质量输出配置

```json
{
  "scripts": {
    "convert:high-quality": "node scripts/convert.js input.svg output.png --scale 4 --dpi 300 --quality 100",
    "convert:web-optimized": "node scripts/convert.js input.svg output.png --scale 2 --dpi 72 --quality 85"
  }
}
```

## 带背景的配置

```json
{
  "scripts": {
    "convert:white-bg": "node scripts/convert.js logo.svg logo-white.png --bg \"#ffffff\"",
    "convert:black-bg": "node scripts/convert.js logo.svg logo-black.png --bg \"#000000\"",
    "convert:dark-bg": "node scripts/convert.js logo.svg logo-dark.png --bg \"#1a1a1a\""
  }
}
```

## 批量生成所有尺寸

```json
{
  "scripts": {
    "generate:all-sizes": "node scripts/generate-icons.js icon.svg ./output 16 32 64 128 256 512 1024",
    "generate:icon-sizes": "node scripts/generate-icons.js icon.svg ./output 16 32 48 64 128",
    "generate:logo-sizes": "node scripts/generate-icons.js logo.svg ./output 256 512 1024 2048"
  }
}
```

## 完整工作流示例

```json
{
  "scripts": {
    "build:icons": "node scripts/convert.js ./assets/svgs ./dist/icons --scale 2",
    "build:app-icons": "node scripts/generate-icons.js app-icon.svg ./dist/app-icons 72 96 144 192 384 512",
    "build:all": "npm run build:icons && npm run build:app-icons",
    "clean": "rm -rf ./dist",
    "rebuild": "npm run clean && npm run build:all"
  }
}
```
