// 主应用程序逻辑

// API 基础URL
const API_BASE_URL = 'http://localhost:3000/api';

// DOM 元素
const coursesGrid = document.getElementById('coursesGrid');
const codeSnippetsGrid = document.getElementById('codeSnippetsGrid');
const shareModal = document.getElementById('shareModal');
const shareCodeBtn = document.getElementById('shareCodeBtn');
const shareCodeForm = document.getElementById('shareCodeForm');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    loadCourses();
    loadCodeSnippets();
    initModal();
    animateStats();
    initScrollAnimations();
});

// 导航功能
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                
                // 更新活动链接
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
    
    // 滚动时更新导航
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// 加载课程数据
async function loadCourses() {
    try {
        const response = await fetch(`${API_BASE_URL}/courses`);
        const courses = await response.json();
        
        coursesGrid.innerHTML = courses.map(course => `
            <div class="course-card fade-in-up">
                <div class="course-image">
                    <i class="${course.icon}"></i>
                </div>
                <div class="course-content">
                    <h3 class="course-title">${course.title}</h3>
                    <p class="course-description">${course.description}</p>
                    <div class="course-meta">
                        <span class="course-level">${course.level}</span>
                        <span class="course-students">
                            <i class="fas fa-user"></i> ${course.students}人学习
                        </span>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('加载课程失败:', error);
        coursesGrid.innerHTML = '<p>加载课程时出错，请稍后再试。</p>';
    }
}

// 加载代码片段
async function loadCodeSnippets() {
    try {
        const response = await fetch(`${API_BASE_URL}/code-snippets`);
        const snippets = await response.json();
        
        codeSnippetsGrid.innerHTML = snippets.map(snippet => `
            <div class="code-snippet-card fade-in-up">
                <div class="snippet-header">
                    <h3 class="snippet-title">${snippet.title}</h3>
                    <span class="snippet-language">${snippet.language}</span>
                </div>
                <pre class="snippet-code"><code>${escapeHtml(snippet.code)}</code></pre>
                <p class="snippet-description">${snippet.description}</p>
                <div class="snippet-footer">
                    <span class="snippet-author">
                        <i class="fas fa-user-circle"></i> ${snippet.author}
                    </span>
                    <div class="snippet-actions">
                        <button class="snippet-action" onclick="likeSnippet(${snippet.id})">
                            <i class="fas fa-heart"></i> ${snippet.likes}
                        </button>
                        <button class="snippet-action" onclick="copyCode(${snippet.id})">
                            <i class="fas fa-copy"></i> 复制
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('加载代码片段失败:', error);
        codeSnippetsGrid.innerHTML = '<p>加载代码片段时出错，请稍后再试。</p>';
    }
}

// 初始化模态框
function initModal() {
    const closeBtn = document.querySelector('.close');
    
    shareCodeBtn.addEventListener('click', () => {
        shareModal.style.display = 'block';
    });
    
    closeBtn.addEventListener('click', () => {
        shareModal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === shareModal) {
            shareModal.style.display = 'none';
        }
    });
    
    shareCodeForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await submitCodeSnippet();
    });
}

// 提交代码片段
async function submitCodeSnippet() {
    const formData = {
        title: document.getElementById('codeTitle').value,
        language: document.getElementById('codeLanguage').value,
        code: document.getElementById('codeContent').value,
        description: document.getElementById('codeDescription').value,
        author: '匿名用户', // 实际应用中应该使用登录用户信息
        likes: 0
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/code-snippets`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            alert('代码分享成功！');
            shareModal.style.display = 'none';
            shareCodeForm.reset();
            loadCodeSnippets(); // 重新加载代码片段
        } else {
            alert('分享失败，请重试。');
        }
    } catch (error) {
        console.error('提交失败:', error);
        alert('网络错误，请检查连接后重试。');
    }
}

// 点赞功能
async function likeSnippet(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/code-snippets/${id}/like`, {
            method: 'POST'
        });
        
        if (response.ok) {
            loadCodeSnippets(); // 重新加载以更新点赞数
        }
    } catch (error) {
        console.error('点赞失败:', error);
    }
}

// 复制代码
function copyCode(id) {
    const codeElement = document.querySelector(`[data-snippet-id="${id}"] .snippet-code code`);
    if (codeElement) {
        const code = codeElement.textContent;
        navigator.clipboard.writeText(code).then(() => {
            alert('代码已复制到剪贴板！');
        }).catch(err => {
            console.error('复制失败:', err);
        });
    }
}

// HTML转义
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// 动画统计数字
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    const animateValue = (element, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.textContent = Math.floor(progress * (end - start) + start).toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateValue(entry.target, 0, target, 2000);
                observer.unobserve(entry.target);
            }
        });
    });
    
    stats.forEach(stat => observer.observe(stat));
}

// 滚动动画
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, {
        threshold: 0.1
    });
    
    // 观察所有需要动画的元素
    document.querySelectorAll('.feature-card, .course-card, .code-snippet-card').forEach(el => {
        observer.observe(el);
    });
}

// 登录按钮
loginBtn.addEventListener('click', () => {
    alert('登录功能开发中...\n请实现完整的用户认证系统。');
});

// 注册按钮
registerBtn.addEventListener('click', () => {
    alert('注册功能开发中...\n请实现完整的用户注册系统。');
});

// 移动端菜单切换
document.querySelector('.mobile-menu-toggle').addEventListener('click', () => {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
});

// 导航栏滚动效果
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});
