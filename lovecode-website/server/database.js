// 数据库管理模块
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class Database {
    constructor() {
        this.db = new sqlite3.Database(
            path.join(__dirname, '../data/lovecode.db'),
            (err) => {
                if (err) {
                    console.error('数据库连接失败:', err);
                } else {
                    console.log('✅ 数据库连接成功');
                    this.initDatabase();
                }
            }
        );
    }

    // 初始化数据库表
    initDatabase() {
        this.db.serialize(() => {
            // 创建课程表
            this.db.run(`
                CREATE TABLE IF NOT EXISTS courses (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    description TEXT NOT NULL,
                    level TEXT DEFAULT '初级',
                    icon TEXT DEFAULT 'fas fa-book',
                    students INTEGER DEFAULT 0,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `);

            // 创建代码片段表
            this.db.run(`
                CREATE TABLE IF NOT EXISTS code_snippets (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    language TEXT NOT NULL,
                    code TEXT NOT NULL,
                    description TEXT,
                    author TEXT DEFAULT '匿名用户',
                    likes INTEGER DEFAULT 0,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `);

            // 检查是否需要插入示例数据
            this.db.get('SELECT COUNT(*) as count FROM courses', (err, row) => {
                if (!err && row.count === 0) {
                    this.insertSampleData();
                }
            });
        });
    }

    // 插入示例数据
    insertSampleData() {
        console.log('📦 正在插入示例数据...');

        const sampleCourses = [
            {
                title: 'JavaScript 从入门到精通',
                description: '全面学习JavaScript，从基础语法到高级特性，掌握前端开发核心技能',
                level: '初级',
                icon: 'fab fa-js',
                students: 8520
            },
            {
                title: 'Python 数据分析实战',
                description: '使用Python进行数据分析，学习NumPy、Pandas等核心库',
                level: '中级',
                icon: 'fab fa-python',
                students: 6340
            },
            {
                title: 'React 现代Web开发',
                description: '学习React框架，构建现代化的单页面应用',
                level: '中级',
                icon: 'fab fa-react',
                students: 7210
            },
            {
                title: 'Node.js 后端开发',
                description: '使用Node.js构建高性能后端服务，掌握Express框架',
                level: '中级',
                icon: 'fab fa-node',
                students: 5890
            },
            {
                title: 'Vue.js 3.0 完整指南',
                description: '深入学习Vue.js 3.0，包括Composition API等新特性',
                level: '初级',
                icon: 'fab fa-vuejs',
                students: 9120
            },
            {
                title: 'TypeScript 实战开发',
                description: '学习TypeScript，为JavaScript项目添加类型安全',
                level: '中级',
                icon: 'fas fa-code',
                students: 4560
            }
        ];

        const sampleSnippets = [
            {
                title: '快速排序算法实现',
                language: 'JavaScript',
                code: `function quickSort(arr) {
    if (arr.length <= 1) return arr;
    
    const pivot = arr[Math.floor(arr.length / 2)];
    const left = arr.filter(x => x < pivot);
    const middle = arr.filter(x => x === pivot);
    const right = arr.filter(x => x > pivot);
    
    return [...quickSort(left), ...middle, ...quickSort(right)];
}

// 使用示例
const numbers = [64, 34, 25, 12, 22, 11, 90];
console.log(quickSort(numbers));`,
                description: '一个简洁的快速排序算法实现，时间复杂度为O(n log n)',
                author: '算法大师',
                likes: 156
            },
            {
                title: 'Python 装饰器示例',
                language: 'Python',
                code: `def timer_decorator(func):
    import time
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} 执行时间: {end - start:.4f}秒")
        return result
    return wrapper

@timer_decorator
def slow_function():
    time.sleep(2)
    return "完成！"

slow_function()`,
                description: '一个计时装饰器，用于测量函数执行时间',
                author: 'Python爱好者',
                likes: 89
            },
            {
                title: 'React 自定义Hook',
                language: 'JavaScript',
                code: `import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : initialValue;
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue];
}

// 使用示例
function App() {
    const [name, setName] = useLocalStorage('name', '');
    return <input value={name} onChange={e => setName(e.target.value)} />;
}`,
                description: '自定义Hook用于localStorage状态管理',
                author: 'React开发者',
                likes: 234
            },
            {
                title: '二分查找算法',
                language: 'Python',
                code: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1

# 使用示例
sorted_array = [1, 3, 5, 7, 9, 11, 13, 15]
result = binary_search(sorted_array, 7)
print(f"找到位置: {result}")`,
                description: '经典二分查找算法，时间复杂度O(log n)',
                author: '算法学习者',
                likes: 178
            }
        ];

        // 插入课程
        const courseStmt = this.db.prepare(`
            INSERT INTO courses (title, description, level, icon, students)
            VALUES (?, ?, ?, ?, ?)
        `);

        sampleCourses.forEach(course => {
            courseStmt.run(
                course.title,
                course.description,
                course.level,
                course.icon,
                course.students
            );
        });
        courseStmt.finalize();

        // 插入代码片段
        const snippetStmt = this.db.prepare(`
            INSERT INTO code_snippets (title, language, code, description, author, likes)
            VALUES (?, ?, ?, ?, ?, ?)
        `);

        sampleSnippets.forEach(snippet => {
            snippetStmt.run(
                snippet.title,
                snippet.language,
                snippet.code,
                snippet.description,
                snippet.author,
                snippet.likes
            );
        });
        snippetStmt.finalize();

        console.log('✅ 示例数据插入完成');
    }

    // 课程相关方法
    getAllCourses(callback) {
        this.db.all('SELECT * FROM courses ORDER BY created_at DESC', callback);
    }

    getCourseById(id, callback) {
        this.db.get('SELECT * FROM courses WHERE id = ?', [id], callback);
    }

    createCourse(course, callback) {
        this.db.run(
            `INSERT INTO courses (title, description, level, icon, students) 
             VALUES (?, ?, ?, ?, ?)`,
            [course.title, course.description, course.level, course.icon, course.students],
            function(err) {
                callback(err, { id: this.lastID });
            }
        );
    }

    searchCourses(query, callback) {
        this.db.all(
            `SELECT * FROM courses 
             WHERE title LIKE ? OR description LIKE ?
             ORDER BY created_at DESC`,
            [`%${query}%`, `%${query}%`],
            callback
        );
    }

    // 代码片段相关方法
    getAllCodeSnippets(callback) {
        this.db.all('SELECT * FROM code_snippets ORDER BY created_at DESC', callback);
    }

    getCodeSnippetById(id, callback) {
        this.db.get('SELECT * FROM code_snippets WHERE id = ?', [id], callback);
    }

    createCodeSnippet(snippet, callback) {
        this.db.run(
            `INSERT INTO code_snippets (title, language, code, description, author, likes)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [snippet.title, snippet.language, snippet.code, snippet.description, snippet.author, snippet.likes],
            function(err) {
                callback(err, { id: this.lastID });
            }
        );
    }

    likeCodeSnippet(id, callback) {
        this.db.run(
            'UPDATE code_snippets SET likes = likes + 1 WHERE id = ?',
            [id],
            callback
        );
    }

    deleteCodeSnippet(id, callback) {
        this.db.run('DELETE FROM code_snippets WHERE id = ?', [id], callback);
    }

    searchCodeSnippets(query, callback) {
        this.db.all(
            `SELECT * FROM code_snippets 
             WHERE title LIKE ? OR description LIKE ? OR language LIKE ?
             ORDER BY created_at DESC`,
            [`%${query}%`, `%${query}%`, `%${query}%`],
            callback
        );
    }

    // 关闭数据库连接
    close(callback) {
        this.db.close(callback);
    }
}

module.exports = Database;
