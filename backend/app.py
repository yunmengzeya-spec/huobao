#!/usr/bin/env python3
# -*- coding: utf-8 -*-
from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import json
import os
import hashlib
import jwt
from functools import wraps

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-change-in-production'
CORS(app)

# 数据存储文件
USERS_FILE = 'users.json'
CODES_FILE = 'codes.json'
CONTACTS_FILE = 'contacts.json'

# 初始化数据文件
def init_data_files():
    if not os.path.exists(USERS_FILE):
        with open(USERS_FILE, 'w', encoding='utf-8') as f:
            json.dump([], f, ensure_ascii=False)
    
    if not os.path.exists(CODES_FILE):
        # 添加示例代码
        sample_codes = [
            {
                'id': 1,
                'title': 'JavaScript 数组去重',
                'language': 'javascript',
                'content': 'const uniqueArray = [...new Set(array)];',
                'description': '使用Set数据结构快速去除数组中的重复元素',
                'author_id': 0,
                'author_name': '系统',
                'likes': 42,
                'views': 128,
                'created_at': datetime.now().isoformat()
            },
            {
                'id': 2,
                'title': 'Python 快速排序',
                'language': 'python',
                'content': '''def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)''',
                'description': '经典的快速排序算法实现',
                'author_id': 0,
                'author_name': '系统',
                'likes': 35,
                'views': 95,
                'created_at': datetime.now().isoformat()
            },
            {
                'id': 3,
                'title': 'Java 单例模式',
                'language': 'java',
                'content': '''public class Singleton {
    private static Singleton instance;
    private Singleton() {}
    public static synchronized Singleton getInstance() {
        if (instance == null) {
            instance = new Singleton();
        }
        return instance;
    }
}''',
                'description': '线程安全的单例模式实现',
                'author_id': 0,
                'author_name': '系统',
                'likes': 28,
                'views': 76,
                'created_at': datetime.now().isoformat()
            }
        ]
        with open(CODES_FILE, 'w', encoding='utf-8') as f:
            json.dump(sample_codes, f, ensure_ascii=False, indent=2)
    
    if not os.path.exists(CONTACTS_FILE):
        with open(CONTACTS_FILE, 'w', encoding='utf-8') as f:
            json.dump([], f, ensure_ascii=False)

# 读取数据
def read_users():
    with open(USERS_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def read_codes():
    with open(CODES_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def read_contacts():
    with open(CONTACTS_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

# 写入数据
def write_users(users):
    with open(USERS_FILE, 'w', encoding='utf-8') as f:
        json.dump(users, f, ensure_ascii=False, indent=2)

def write_codes(codes):
    with open(CODES_FILE, 'w', encoding='utf-8') as f:
        json.dump(codes, f, ensure_ascii=False, indent=2)

def write_contacts(contacts):
    with open(CONTACTS_FILE, 'w', encoding='utf-8') as f:
        json.dump(contacts, f, ensure_ascii=False, indent=2)

# JWT token验证装饰器
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            try:
                token = auth_header.split(' ')[1]  # Bearer <token>
            except IndexError:
                return jsonify({'message': 'Token格式错误'}), 401
        
        if not token:
            return jsonify({'message': '缺少访问令牌'}), 401
        
        try:
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
            current_user_id = data['user_id']
        except jwt.ExpiredSignatureError:
            return jsonify({'message': '令牌已过期'}), 401
        except jwt.InvalidTokenError:
            return jsonify({'message': '无效的令牌'}), 401
        
        return f(current_user_id, *args, **kwargs)
    return decorated

# 路由

@app.route('/api/auth/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        password = data.get('password')
        
        if not name or not email or not password:
            return jsonify({'message': '请填写所有字段'}), 400
        
        users = read_users()
        
        # 检查邮箱是否已存在
        if any(user['email'] == email for user in users):
            return jsonify({'message': '该邮箱已被注册'}), 400
        
        # 创建新用户
        new_user = {
            'id': len(users) + 1,
            'name': name,
            'email': email,
            'password': hashlib.sha256(password.encode()).hexdigest(),  # 简单哈希，生产环境应使用bcrypt
            'created_at': datetime.now().isoformat()
        }
        
        users.append(new_user)
        write_users(users)
        
        # 生成token
        token = jwt.encode({
            'user_id': new_user['id'],
            'email': email
        }, app.config['SECRET_KEY'], algorithm='HS256')
        
        return jsonify({
            'message': '注册成功',
            'token': token,
            'user': {
                'id': new_user['id'],
                'name': new_user['name'],
                'email': new_user['email']
            }
        }), 201
        
    except Exception as e:
        return jsonify({'message': f'注册失败: {str(e)}'}), 500

@app.route('/api/auth/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')
        
        if not email or not password:
            return jsonify({'message': '请填写邮箱和密码'}), 400
        
        users = read_users()
        password_hash = hashlib.sha256(password.encode()).hexdigest()
        
        user = next((u for u in users if u['email'] == email and u['password'] == password_hash), None)
        
        if not user:
            return jsonify({'message': '邮箱或密码错误'}), 401
        
        # 生成token
        token = jwt.encode({
            'user_id': user['id'],
            'email': email
        }, app.config['SECRET_KEY'], algorithm='HS256')
        
        return jsonify({
            'message': '登录成功',
            'token': token,
            'user': {
                'id': user['id'],
                'name': user['name'],
                'email': user['email']
            }
        }), 200
        
    except Exception as e:
        return jsonify({'message': f'登录失败: {str(e)}'}), 500

@app.route('/api/codes', methods=['GET'])
def get_codes():
    try:
        language = request.args.get('language')
        codes = read_codes()
        
        if language and language != 'all':
            codes = [c for c in codes if c['language'] == language]
        
        # 按创建时间倒序排列
        codes.sort(key=lambda x: x['created_at'], reverse=True)
        
        return jsonify({
            'codes': codes,
            'total': len(codes)
        }), 200
        
    except Exception as e:
        return jsonify({'message': f'获取代码失败: {str(e)}'}), 500

@app.route('/api/codes', methods=['POST'])
@token_required
def create_code(current_user_id):
    try:
        data = request.get_json()
        title = data.get('title')
        language = data.get('language')
        content = data.get('content')
        description = data.get('description', '')
        
        if not title or not language or not content:
            return jsonify({'message': '请填写标题、语言和代码内容'}), 400
        
        codes = read_codes()
        users = read_users()
        
        user = next((u for u in users if u['id'] == current_user_id), None)
        author_name = user['name'] if user else '未知用户'
        
        new_code = {
            'id': max([c['id'] for c in codes], default=0) + 1,
            'title': title,
            'language': language,
            'content': content,
            'description': description,
            'author_id': current_user_id,
            'author_name': author_name,
            'likes': 0,
            'views': 0,
            'created_at': datetime.now().isoformat()
        }
        
        codes.append(new_code)
        write_codes(codes)
        
        return jsonify({
            'message': '代码发布成功',
            'code': new_code
        }), 201
        
    except Exception as e:
        return jsonify({'message': f'发布失败: {str(e)}'}), 500

@app.route('/api/codes/<int:code_id>', methods=['GET'])
def get_code(code_id):
    try:
        codes = read_codes()
        code = next((c for c in codes if c['id'] == code_id), None)
        
        if not code:
            return jsonify({'message': '代码不存在'}), 404
        
        # 增加浏览量
        code['views'] = code.get('views', 0) + 1
        write_codes(codes)
        
        return jsonify({'code': code}), 200
        
    except Exception as e:
        return jsonify({'message': f'获取代码失败: {str(e)}'}), 500

@app.route('/api/codes/<int:code_id>/like', methods=['POST'])
def like_code(code_id):
    try:
        codes = read_codes()
        code = next((c for c in codes if c['id'] == code_id), None)
        
        if not code:
            return jsonify({'message': '代码不存在'}), 404
        
        code['likes'] = code.get('likes', 0) + 1
        write_codes(codes)
        
        return jsonify({
            'message': '点赞成功',
            'likes': code['likes']
        }), 200
        
    except Exception as e:
        return jsonify({'message': f'点赞失败: {str(e)}'}), 500

@app.route('/api/contact', methods=['POST'])
def contact():
    try:
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        message = data.get('message')
        
        if not name or not email or not message:
            return jsonify({'message': '请填写所有字段'}), 400
        
        contacts = read_contacts()
        
        new_contact = {
            'id': len(contacts) + 1,
            'name': name,
            'email': email,
            'message': message,
            'created_at': datetime.now().isoformat()
        }
        
        contacts.append(new_contact)
        write_contacts(contacts)
        
        return jsonify({
            'message': '消息发送成功'
        }), 201
        
    except Exception as e:
        return jsonify({'message': f'发送失败: {str(e)}'}), 500

@app.route('/api/stats', methods=['GET'])
def get_stats():
    try:
        codes = read_codes()
        users = read_users()
        
        total_codes = len(codes)
        total_users = len(users)
        total_views = sum(c.get('views', 0) for c in codes)
        
        return jsonify({
            'total_codes': total_codes,
            'total_users': total_users,
            'total_views': total_views
        }), 200
        
    except Exception as e:
        return jsonify({'message': f'获取统计失败: {str(e)}'}), 500

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok'}), 200

if __name__ == '__main__':
    init_data_files()
    print("数据文件初始化完成")
    print("服务器启动在 http://localhost:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)
