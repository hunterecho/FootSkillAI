#!/bin/bash

# FootSkill AI - Web版启动脚本
# 自动检测并启动HTTP服务器

echo "========================================"
echo "  FootSkill AI - 足球训练姿态分析"
echo "========================================"
echo ""

# 检查必要文件
if [ ! -f "football-analyzer.html" ]; then
    echo "❌ 错误: 找不到 football-analyzer.html"
    echo "请确保在项目根目录运行此脚本"
    exit 1
fi

if [ ! -d "assets/mediapipe/models" ]; then
    echo "⚠️  警告: 模型文件目录不存在"
    echo "请先运行: bash assets/mediapipe/download-models.sh"
    echo ""
fi

# 选择端口
PORT=8080
echo "📡 准备启动本地服务器..."
echo "📂 项目目录: $(pwd)"
echo "🌐 访问地址: http://localhost:$PORT/football-analyzer.html"
echo ""
echo "按 Ctrl+C 停止服务器"
echo ""

# 检测可用的服务器工具
if command -v python3 &> /dev/null; then
    echo "✅ 使用 Python3 服务器"
    python3 -m http.server $PORT

elif command -v python &> /dev/null; then
    echo "✅ 使用 Python 服务器"
    python -m http.server $PORT

elif command -v node &> /dev/null; then
    echo "✅ 使用 Node.js 服务器"
    if ! command -v http-server &> /dev/null; then
        echo "📦 安装 http-server..."
        npm install -g http-server
    fi
    http-server -p $PORT

else
    echo "❌ 未找到可用的服务器工具"
    echo "请安装 Python3 或 Node.js"
    exit 1
fi
