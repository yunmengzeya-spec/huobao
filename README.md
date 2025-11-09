# LoveCode - 代码分享平台

这是一个现代化的代码分享平台，使用 HTML + CSS + JavaScript 构建前端，Flask 构建后端 API。

## 功能特性

- 🎨 现代化的响应式设计
- 💻 代码分享和展示
- 👥 用户注册和登录系统
- ❤️ 点赞和浏览统计
- 🔍 代码搜索和过滤
- 📱 移动端友好
- 🎯 平滑滚动和动画效果

## 项目结构

```
/workspace
├── index.html          # 主页面
├── css/
│   └── style.css      # 样式文件
├── js/
│   └── main.js        # JavaScript 交互逻辑
├── backend/
│   ├── app.py         # Flask 后端服务器
│   ├── requirements.txt # Python 依赖
│   ├── users.json     # 用户数据（自动生成）
│   ├── codes.json     # 代码数据（自动生成）
│   └── contacts.json  # 联系数据（自动生成）
└── README.md          # 项目说明
```

## 安装和运行

### 1. 安装后端依赖

```bash
cd backend
pip3 install -r requirements.txt
```

### 2. 启动后端服务器

```bash
python3 app.py
```

后端服务器将在 `http://localhost:5000` 启动。

### 3. 启动前端

有几种方式可以运行前端：

#### 方式一：使用 Python 简单服务器

```bash
# 在项目根目录
python3 -m http.server 8000
```

然后在浏览器中访问 `http://localhost:8000`

#### 方式二：使用 Node.js http-server

```bash
# 安装 http-server（如果还没有）
npm install -g http-server

# 启动服务器
http-server -p 8000
```

#### 方式三：直接打开 HTML 文件

注意：直接打开 HTML 文件时，由于浏览器的 CORS 限制，API 请求可能会失败。建议使用本地服务器。

## API 接口说明

### 认证接口

- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录

### 代码接口

- `GET /api/codes` - 获取代码列表（支持 `?language=javascript` 过滤）
- `POST /api/codes` - 发布代码（需要认证）
- `GET /api/codes/<id>` - 获取单个代码详情
- `POST /api/codes/<id>/like` - 点赞代码

### 其他接口

- `POST /api/contact` - 发送联系消息
- `GET /api/stats` - 获取统计数据
- `GET /api/health` - 健康检查

## 使用说明

1. **注册账号**：点击右上角"注册"按钮，填写用户名、邮箱和密码
2. **登录**：使用注册的邮箱和密码登录
3. **浏览代码**：在首页浏览热门代码，可以使用语言过滤器筛选
4. **分享代码**：登录后点击"分享代码"按钮，填写代码信息并发布
5. **互动**：为喜欢的代码点赞，查看浏览量

## 技术栈

### 前端
- HTML5
- CSS3 (使用 CSS Grid 和 Flexbox)
- Vanilla JavaScript (ES6+)
- Font Awesome 图标库

### 后端
- Python 3
- Flask (Web 框架)
- Flask-CORS (跨域支持)
- PyJWT (JWT 认证)
- JSON 文件存储（可替换为数据库）

## 注意事项

1. **生产环境**：当前使用 JSON 文件存储数据，生产环境建议使用数据库（如 PostgreSQL、MySQL）
2. **安全性**：密码使用简单哈希，生产环境应使用 bcrypt 等安全哈希算法
3. **SECRET_KEY**：请在生产环境中更改 `app.py` 中的 `SECRET_KEY`
4. **CORS**：当前允许所有来源的跨域请求，生产环境应限制允许的域名

## 开发计划

- [ ] 代码详情页面
- [ ] 用户个人中心
- [ ] 代码评论功能
- [ ] 代码收藏功能
- [ ] 代码搜索功能
- [ ] 数据库集成
- [ ] 代码语法高亮增强
- [ ] 图片上传功能

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！
