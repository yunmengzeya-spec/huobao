// LoveCode 后端服务器
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const Database = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// 初始化数据库
const db = new Database();

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 静态文件服务
app.use(express.static(path.join(__dirname, '../public')));

// API 路由

// 获取所有课程
app.get('/api/courses', (req, res) => {
    db.getAllCourses((err, courses) => {
        if (err) {
            res.status(500).json({ error: '获取课程失败' });
        } else {
            res.json(courses);
        }
    });
});

// 获取单个课程
app.get('/api/courses/:id', (req, res) => {
    db.getCourseById(req.params.id, (err, course) => {
        if (err) {
            res.status(500).json({ error: '获取课程失败' });
        } else if (!course) {
            res.status(404).json({ error: '课程不存在' });
        } else {
            res.json(course);
        }
    });
});

// 创建新课程
app.post('/api/courses', (req, res) => {
    const { title, description, level, icon, students } = req.body;
    
    if (!title || !description) {
        return res.status(400).json({ error: '标题和描述是必需的' });
    }
    
    db.createCourse({ title, description, level, icon, students }, (err, result) => {
        if (err) {
            res.status(500).json({ error: '创建课程失败' });
        } else {
            res.status(201).json({ id: result.id, message: '课程创建成功' });
        }
    });
});

// 获取所有代码片段
app.get('/api/code-snippets', (req, res) => {
    db.getAllCodeSnippets((err, snippets) => {
        if (err) {
            res.status(500).json({ error: '获取代码片段失败' });
        } else {
            res.json(snippets);
        }
    });
});

// 获取单个代码片段
app.get('/api/code-snippets/:id', (req, res) => {
    db.getCodeSnippetById(req.params.id, (err, snippet) => {
        if (err) {
            res.status(500).json({ error: '获取代码片段失败' });
        } else if (!snippet) {
            res.status(404).json({ error: '代码片段不存在' });
        } else {
            res.json(snippet);
        }
    });
});

// 创建新代码片段
app.post('/api/code-snippets', (req, res) => {
    const { title, language, code, description, author } = req.body;
    
    if (!title || !language || !code) {
        return res.status(400).json({ error: '标题、语言和代码是必需的' });
    }
    
    db.createCodeSnippet({ 
        title, 
        language, 
        code, 
        description: description || '', 
        author: author || '匿名用户',
        likes: 0
    }, (err, result) => {
        if (err) {
            res.status(500).json({ error: '创建代码片段失败' });
        } else {
            res.status(201).json({ id: result.id, message: '代码片段创建成功' });
        }
    });
});

// 点赞代码片段
app.post('/api/code-snippets/:id/like', (req, res) => {
    db.likeCodeSnippet(req.params.id, (err) => {
        if (err) {
            res.status(500).json({ error: '点赞失败' });
        } else {
            res.json({ message: '点赞成功' });
        }
    });
});

// 删除代码片段
app.delete('/api/code-snippets/:id', (req, res) => {
    db.deleteCodeSnippet(req.params.id, (err) => {
        if (err) {
            res.status(500).json({ error: '删除失败' });
        } else {
            res.json({ message: '删除成功' });
        }
    });
});

// 搜索课程
app.get('/api/courses/search/:query', (req, res) => {
    db.searchCourses(req.params.query, (err, courses) => {
        if (err) {
            res.status(500).json({ error: '搜索失败' });
        } else {
            res.json(courses);
        }
    });
});

// 搜索代码片段
app.get('/api/code-snippets/search/:query', (req, res) => {
    db.searchCodeSnippets(req.params.query, (err, snippets) => {
        if (err) {
            res.status(500).json({ error: '搜索失败' });
        } else {
            res.json(snippets);
        }
    });
});

// 健康检查
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        message: 'LoveCode API is running',
        timestamp: new Date().toISOString()
    });
});

// 404处理
app.use((req, res) => {
    if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API端点不存在' });
    } else {
        res.sendFile(path.join(__dirname, '../public/index.html'));
    }
});

// 错误处理
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: '服务器内部错误' });
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════╗
║                                           ║
║        🚀 LoveCode Server Started         ║
║                                           ║
║   Server: http://localhost:${PORT}         ║
║   API:    http://localhost:${PORT}/api    ║
║                                           ║
║   💻 让编程成为一种享受                    ║
║                                           ║
╚═══════════════════════════════════════════╝
    `);
});

// 优雅关闭
process.on('SIGTERM', () => {
    console.log('收到SIGTERM信号，正在关闭服务器...');
    db.close(() => {
        console.log('数据库连接已关闭');
        process.exit(0);
    });
});

module.exports = app;
