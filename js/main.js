// API基础URL
const API_BASE_URL = 'http://localhost:5000/api';

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initModals();
    initForms();
    loadCodeSnippets();
    initScrollAnimations();
    initStatsCounter();
});

// 导航功能
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 移动端菜单切换
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // 平滑滚动
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                    navMenu.classList.remove('active');
                }
            }
        });
    });

    // 导航栏滚动效果
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        }
        lastScroll = currentScroll;
    });

    // 活动链接高亮
    window.addEventListener('scroll', updateActiveNavLink);
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            if (navLink) navLink.classList.add('active');
        }
    });
}

// 模态框功能
function initModals() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const shareBtn = document.getElementById('shareBtn');
    const exploreBtn = document.getElementById('exploreBtn');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const shareModal = document.getElementById('shareModal');
    const closeButtons = document.querySelectorAll('.close');

    // 打开模态框
    if (loginBtn) {
        loginBtn.addEventListener('click', () => openModal(loginModal));
    }
    if (registerBtn) {
        registerBtn.addEventListener('click', () => openModal(registerModal));
    }
    if (shareBtn) {
        shareBtn.addEventListener('click', () => openModal(shareModal));
    }
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            document.querySelector('#explore').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // 关闭模态框
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            closeModal(modal);
        });
    });

    // 点击外部关闭
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });
}

function openModal(modal) {
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modal) {
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// 表单处理
function initForms() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const shareForm = document.getElementById('shareForm');
    const contactForm = document.getElementById('contactForm');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    if (shareForm) {
        shareForm.addEventListener('submit', handleShareCode);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', handleContact);
    }
}

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();
        if (response.ok) {
            alert('登录成功！');
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            closeModal(document.getElementById('loginModal'));
            updateNavForLoggedIn();
        } else {
            alert(data.message || '登录失败');
        }
    } catch (error) {
        console.error('登录错误:', error);
        alert('登录时发生错误，请稍后重试');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password }),
        });

        const data = await response.json();
        if (response.ok) {
            alert('注册成功！');
            closeModal(document.getElementById('registerModal'));
            openModal(document.getElementById('loginModal'));
        } else {
            alert(data.message || '注册失败');
        }
    } catch (error) {
        console.error('注册错误:', error);
        alert('注册时发生错误，请稍后重试');
    }
}

async function handleShareCode(e) {
    e.preventDefault();
    const title = document.getElementById('codeTitle').value;
    const language = document.getElementById('codeLanguage').value;
    const content = document.getElementById('codeContent').value;
    const description = document.getElementById('codeDescription').value;

    const token = localStorage.getItem('token');
    if (!token) {
        alert('请先登录');
        closeModal(document.getElementById('shareModal'));
        openModal(document.getElementById('loginModal'));
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/codes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ title, language, content, description }),
        });

        const data = await response.json();
        if (response.ok) {
            alert('代码发布成功！');
            closeModal(document.getElementById('shareModal'));
            shareForm.reset();
            loadCodeSnippets();
        } else {
            alert(data.message || '发布失败');
        }
    } catch (error) {
        console.error('发布错误:', error);
        alert('发布时发生错误，请稍后重试');
    }
}

async function handleContact(e) {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;

    try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, message }),
        });

        const data = await response.json();
        if (response.ok) {
            alert('消息发送成功！我们会尽快回复您。');
            contactForm.reset();
        } else {
            alert(data.message || '发送失败');
        }
    } catch (error) {
        console.error('发送错误:', error);
        alert('发送时发生错误，请稍后重试');
    }
}

// 加载代码片段
async function loadCodeSnippets(filter = 'all') {
    const codeGrid = document.getElementById('codeGrid');
    if (!codeGrid) return;

    try {
        const url = filter === 'all' 
            ? `${API_BASE_URL}/codes`
            : `${API_BASE_URL}/codes?language=${filter}`;
        
        const response = await fetch(url);
        const data = await response.json();

        if (response.ok && data.codes) {
            displayCodeSnippets(data.codes);
        } else {
            // 如果没有后端，显示示例数据
            displayCodeSnippets(getSampleCodes());
        }
    } catch (error) {
        console.error('加载代码错误:', error);
        // 显示示例数据
        displayCodeSnippets(getSampleCodes());
    }
}

function displayCodeSnippets(codes) {
    const codeGrid = document.getElementById('codeGrid');
    if (!codeGrid) return;

    codeGrid.innerHTML = codes.map(code => `
        <div class="code-card">
            <div class="code-card-header">
                <h3 class="code-card-title">${escapeHtml(code.title)}</h3>
                <span class="code-language">${code.language}</span>
            </div>
            <div class="code-card-body">
                <pre class="code-preview">${escapeHtml(code.content.substring(0, 200))}${code.content.length > 200 ? '...' : ''}</pre>
                ${code.description ? `<p class="code-description">${escapeHtml(code.description)}</p>` : ''}
            </div>
            <div class="code-card-footer">
                <div class="code-actions">
                    <span class="code-action" onclick="likeCode(${code.id})">
                        <i class="fas fa-heart"></i>
                        <span>${code.likes || 0}</span>
                    </span>
                    <span class="code-action" onclick="viewCode(${code.id})">
                        <i class="fas fa-eye"></i>
                        <span>${code.views || 0}</span>
                    </span>
                </div>
                <small style="color: var(--text-light);">${formatDate(code.created_at)}</small>
            </div>
        </div>
    `).join('');
}

function getSampleCodes() {
    return [
        {
            id: 1,
            title: 'JavaScript 数组去重',
            language: 'javascript',
            content: 'const uniqueArray = [...new Set(array)];',
            description: '使用Set数据结构快速去除数组中的重复元素',
            likes: 42,
            views: 128,
            created_at: new Date().toISOString()
        },
        {
            id: 2,
            title: 'Python 快速排序',
            language: 'python',
            content: `def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)`,
            description: '经典的快速排序算法实现',
            likes: 35,
            views: 95,
            created_at: new Date().toISOString()
        },
        {
            id: 3,
            title: 'Java 单例模式',
            language: 'java',
            content: `public class Singleton {
    private static Singleton instance;
    private Singleton() {}
    public static synchronized Singleton getInstance() {
        if (instance == null) {
            instance = new Singleton();
        }
        return instance;
    }
}`,
            description: '线程安全的单例模式实现',
            likes: 28,
            views: 76,
            created_at: new Date().toISOString()
        }
    ];
}

// 代码过滤
document.addEventListener('DOMContentLoaded', function() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.getAttribute('data-filter');
            loadCodeSnippets(filter);
        });
    });

    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            // 加载更多逻辑
            alert('加载更多功能开发中...');
        });
    }
});

// 工具函数
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return '今天';
    if (days === 1) return '昨天';
    if (days < 7) return `${days}天前`;
    if (days < 30) return `${Math.floor(days / 7)}周前`;
    return date.toLocaleDateString('zh-CN');
}

function likeCode(id) {
    alert(`点赞代码 #${id}`);
    // 实现点赞功能
}

function viewCode(id) {
    alert(`查看代码 #${id}`);
    // 实现查看详情功能
}

// 滚动动画
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .code-card, .about-content').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// 统计数字动画
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounter(entry.target);
            }
        });
    }, observerOptions);

    stats.forEach(stat => observer.observe(stat));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// 更新导航栏（登录后）
function updateNavForLoggedIn() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.name) {
        const navActions = document.querySelector('.nav-actions');
        if (navActions) {
            navActions.innerHTML = `
                <span style="margin-right: 1rem; color: var(--text-color);">欢迎, ${user.name}</span>
                <button class="btn btn-outline" onclick="logout()">退出</button>
            `;
        }
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    location.reload();
}

// 检查登录状态
document.addEventListener('DOMContentLoaded', function() {
    const token = localStorage.getItem('token');
    if (token) {
        updateNavForLoggedIn();
    }
});
