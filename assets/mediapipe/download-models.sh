#!/bin/bash

# MediaPipe Pose 模型下载脚本
# 自动下载所有必需的模型文件到本地

CDN_BASE="https://cdn.jsdelivr.net/npm/@mediapipe/pose@0.5.1675469404"
MODELS_DIR="$(dirname "$0")/models"

echo "========================================"
echo "MediaPipe Pose 模型下载脚本"
echo "========================================"
echo ""

# 创建目录
mkdir -p "$MODELS_DIR"

# 下载所有必需的模型文件
FILES=(
  "pose.js"
  "pose_solution_packed_assets_loader.js"
  "pose_solution_wasm_bin.js"
  "pose_solution_simd_wasm_bin.js"
  "pose_web.binarypb"
)

echo "开始下载模型文件到: $MODELS_DIR"
echo ""

for file in "${FILES[@]}"; do
  echo "📥 下载: $file"
  if curl -L -o "$MODELS_DIR/$file" "$CDN_BASE/$file" 2>&1; then
    SIZE=$(ls -lh "$MODELS_DIR/$file" | awk '{print $5}')
    echo "✅ 完成: $file ($SIZE)"
  else
    echo "❌ 失败: $file"
  fi
  echo ""
done

echo "========================================"
echo "下载完成！"
echo "========================================"
echo ""
echo "所有模型文件已保存到: $MODELS_DIR"
echo ""
ls -lh "$MODELS_DIR"
echo ""
echo "现在可以启动模型服务器了："
echo "  cd $MODELS_DIR/.."
echo "  node models-server.js"
