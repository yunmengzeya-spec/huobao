# 🎯 LoveCode 网站启动指南

## 快速启动（3步）

### 1️⃣ 安装依赖
```bash
cd lovecode-website
npm install
```

等待依赖安装完成...

### 2️⃣ 启动服务器
```bash
npm start
```

你会看到类似的输出：
```
╔═══════════════════════════════════════════╗
║                                           ║
║        🚀 LoveCode Server Started         ║
║                                           ║
║   Server: http://localhost:3000           ║
║   API:    http://localhost:3000/api       ║
║                                           ║
║   💻 让编程成为一种享受                    ║
║                                           ║
╚═══════════════════════════════════════════╝
```

### 3️⃣ 访问网站
在浏览器中打开：
```
http://localhost:3000
```

## 🎉 成功！

你现在应该可以看到：
- ✅ 精美的主页
- ✅ 课程展示
- ✅ 代码分享功能
- ✅ 响应式设计

## 🧪 测试功能

### 浏览课程
滚动到"热门课程"部分，查看预加载的示例课程。

### 分享代码
1. 点击"分享代码"按钮
2. 填写代码信息
3. 提交查看效果

### 点赞功能
在代码片段区域，点击❤️图标为代码点赞。

### API测试
测试API是否正常工作：
```bash
# 获取所有课程
curl http://localhost:3000/api/courses

# 获取所有代码片段
curl http://localhost:3000/api/code-snippets

# 健康检查
curl http://localhost:3000/api/health
```

## 🛠️ 开发模式

使用自动重启（需要先安装nodemon）：
```bash
npm run dev
```

## 📱 移动端测试

在同一网络下，使用手机访问：
```
http://[你的电脑IP]:3000
```

查找电脑IP：
```bash
# Windows
ipconfig

# Mac/Linux
ifconfig
# 或
ip addr show
```

## 🎨 自定义修改

### 修改颜色主题
编辑 `public/css/style.css` 的CSS变量：
```css
:root {
    --primary-color: #6366f1;  /* 主色调 */
    --secondary-color: #8b5cf6; /* 次色调 */
    --accent-color: #ec4899;    /* 强调色 */
}
```

### 添加新课程
使用API添加：
```bash
curl -X POST http://localhost:3000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "你的课程名称",
    "description": "课程描述",
    "level": "初级",
    "icon": "fas fa-code",
    "students": 0
  }'
```

### 修改端口
创建 `.env` 文件：
```
PORT=8080
```

或直接运行：
```bash
PORT=8080 npm start
```

## ❓ 常见问题

### Q: 端口3000已被占用？
**A:** 使用其他端口：
```bash
PORT=8080 npm start
```

### Q: 找不到npm命令？
**A:** 需要先安装Node.js：
- 访问 https://nodejs.org/
- 下载并安装LTS版本
- 重启终端

### Q: 数据库错误？
**A:** 删除数据库重新初始化：
```bash
rm -rf data/lovecode.db
npm start
```

### Q: 页面显示不正常？
**A:** 清除浏览器缓存或使用无痕模式（Ctrl+Shift+N）

## 🔄 停止服务器

在运行服务器的终端中按：
```
Ctrl + C
```

## 📚 下一步

- 阅读 `README.md` 了解完整文档
- 查看 `server/app.js` 了解后端API
- 修改 `public/index.html` 定制页面内容
- 探索 `public/css/style.css` 调整样式

## 🎓 学习建议

1. **前端开发**: 查看 `public/js/app.js` 学习API调用
2. **后端开发**: 阅读 `server/app.js` 了解Express路由
3. **数据库**: 研究 `server/database.js` 学习SQLite操作
4. **UI设计**: 分析 `public/css/style.css` 学习现代CSS

---

**祝你使用愉快！如有问题，请查看README.md或提交Issue。** 🚀
