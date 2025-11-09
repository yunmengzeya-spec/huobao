# 🚀 LoveCode - 爱代码编程学习平台

一个现代化的编程学习网站，提供课程学习、代码分享和社区交流功能。

## ✨ 功能特点

- 📚 **课程系统** - 丰富的编程课程，从入门到精通
- 💻 **代码分享** - 分享和学习代码片段
- 🎨 **现代UI** - 精美的响应式设计，支持多设备访问
- ⚡ **高性能** - 快速加载，流畅体验
- 🗄️ **数据持久化** - SQLite数据库存储
- 🔍 **搜索功能** - 快速找到想要的课程和代码

## 🛠️ 技术栈

### 前端
- **HTML5** - 语义化标签
- **CSS3** - 现代布局和动画
- **JavaScript (ES6+)** - 原生JavaScript，无框架依赖
- **Font Awesome** - 图标库

### 后端
- **Node.js** - JavaScript运行环境
- **Express** - Web应用框架
- **SQLite3** - 轻量级数据库
- **CORS** - 跨域资源共享

## 📦 项目结构

```
lovecode-website/
├── public/              # 前端静态文件
│   ├── index.html      # 主页面
│   ├── css/
│   │   └── style.css   # 样式文件
│   ├── js/
│   │   └── app.js      # 前端逻辑
│   └── images/         # 图片资源
├── server/             # 后端服务
│   ├── app.js         # Express服务器
│   └── database.js    # 数据库管理
├── data/              # 数据库文件
│   └── lovecode.db    # SQLite数据库（自动创建）
├── package.json       # 项目依赖
└── README.md         # 项目说明
```

## 🚀 快速开始

### 前置要求

- Node.js >= 14.0.0
- npm >= 6.0.0

### 安装步骤

1. **克隆或进入项目目录**
```bash
cd lovecode-website
```

2. **安装依赖**
```bash
npm install
```

3. **启动服务器**
```bash
npm start
```

4. **访问网站**
打开浏览器访问: `http://localhost:3000`

### 开发模式

使用nodemon自动重启服务器：

```bash
npm run dev
```

## 📡 API 接口

### 课程相关

- `GET /api/courses` - 获取所有课程
- `GET /api/courses/:id` - 获取单个课程
- `POST /api/courses` - 创建新课程
- `GET /api/courses/search/:query` - 搜索课程

### 代码片段相关

- `GET /api/code-snippets` - 获取所有代码片段
- `GET /api/code-snippets/:id` - 获取单个代码片段
- `POST /api/code-snippets` - 创建新代码片段
- `POST /api/code-snippets/:id/like` - 点赞代码片段
- `DELETE /api/code-snippets/:id` - 删除代码片段
- `GET /api/code-snippets/search/:query` - 搜索代码片段

### 健康检查

- `GET /api/health` - 服务器健康状态

## 💡 使用示例

### 创建新课程

```bash
curl -X POST http://localhost:3000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Go语言入门",
    "description": "学习Go语言基础",
    "level": "初级",
    "icon": "fab fa-golang",
    "students": 0
  }'
```

### 分享代码片段

```bash
curl -X POST http://localhost:3000/api/code-snippets \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Hello World",
    "language": "Python",
    "code": "print(\"Hello, World!\")",
    "description": "Python入门示例",
    "author": "张三"
  }'
```

## 🎨 界面预览

网站包含以下主要部分：

1. **导航栏** - 固定顶部，支持平滑滚动
2. **英雄区域** - 动画统计数字，吸引眼球
3. **特色功能** - 展示平台核心优势
4. **课程展示** - 卡片式课程列表
5. **代码分享** - 代码片段展示和分享
6. **社区区域** - 社区功能入口
7. **页脚** - 链接和社交媒体

## 🔧 配置说明

### 修改端口

在 `server/app.js` 中修改：

```javascript
const PORT = process.env.PORT || 3000;
```

或使用环境变量：

```bash
PORT=8080 npm start
```

### 数据库位置

数据库文件默认保存在 `data/lovecode.db`，可在 `server/database.js` 中修改。

## 📝 数据库结构

### courses 表

| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER | 主键，自增 |
| title | TEXT | 课程标题 |
| description | TEXT | 课程描述 |
| level | TEXT | 难度级别 |
| icon | TEXT | 图标类名 |
| students | INTEGER | 学生人数 |
| created_at | DATETIME | 创建时间 |

### code_snippets 表

| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER | 主键，自增 |
| title | TEXT | 标题 |
| language | TEXT | 编程语言 |
| code | TEXT | 代码内容 |
| description | TEXT | 描述 |
| author | TEXT | 作者 |
| likes | INTEGER | 点赞数 |
| created_at | DATETIME | 创建时间 |

## 🌟 功能扩展建议

- [ ] 用户认证系统（注册、登录、权限管理）
- [ ] 课程视频播放功能
- [ ] 在线代码编辑器
- [ ] 评论和讨论系统
- [ ] 学习进度追踪
- [ ] 证书系统
- [ ] 支付集成
- [ ] 邮件通知
- [ ] 多语言支持
- [ ] 深色模式

## 🐛 故障排除

### 端口被占用

如果3000端口被占用，修改端口或关闭占用端口的程序：

```bash
# 查找占用端口的进程
lsof -i :3000

# 或使用其他端口
PORT=8080 npm start
```

### 数据库错误

删除数据库文件重新初始化：

```bash
rm data/lovecode.db
npm start
```

### 依赖安装失败

清除缓存重新安装：

```bash
rm -rf node_modules package-lock.json
npm install
```

## 📄 许可证

MIT License

## 👥 贡献

欢迎提交问题和拉取请求！

## 📧 联系方式

如有问题，请提交 Issue 或联系开发团队。

---

**让编程成为一种享受！** ❤️ Made with Love
