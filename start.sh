#!/bin/bash

echo "==================================="
echo "LoveCode 代码分享平台"
echo "==================================="
echo ""

# 检查 Python3 是否安装
if ! command -v python3 &> /dev/null; then
    echo "错误: 未找到 Python3，请先安装 Python3"
    exit 1
fi

# 检查是否在项目根目录
if [ ! -f "backend/app.py" ]; then
    echo "错误: 请在项目根目录运行此脚本"
    exit 1
fi

# 进入后端目录
cd backend

# 检查虚拟环境
if [ ! -d "venv" ]; then
    echo "创建虚拟环境..."
    python3 -m venv venv
fi

# 激活虚拟环境
echo "激活虚拟环境..."
source venv/bin/activate

# 安装依赖
echo "安装依赖..."
pip install -q -r requirements.txt

# 返回项目根目录
cd ..

# 启动后端服务器（后台运行）
echo "启动后端服务器..."
cd backend
python3 app.py > ../backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# 等待后端启动
sleep 2

# 检查后端是否启动成功
if ps -p $BACKEND_PID > /dev/null; then
    echo "✓ 后端服务器已启动 (PID: $BACKEND_PID)"
    echo "  后端地址: http://localhost:5000"
    echo ""
    echo "启动前端服务器..."
    echo "  前端地址: http://localhost:8000"
    echo ""
    echo "按 Ctrl+C 停止服务器"
    echo ""
    
    # 启动前端服务器
    python3 -m http.server 8000
else
    echo "错误: 后端服务器启动失败"
    echo "查看日志: cat backend.log"
    exit 1
fi

# 清理：当脚本退出时停止后端
trap "kill $BACKEND_PID 2>/dev/null" EXIT
