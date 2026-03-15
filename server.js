const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const JWT_SECRET = 'iotors-secret-key-2026-change-in-production';

// 中间件
app.use(cors());
app.use(express.json());

// 提供静态文件服务（login.html 等）
app.use(express.static(__dirname));

// 用户数据文件路径
const USERS_FILE = path.join(__dirname, 'users.json');

// 初始化用户数据
function loadUsers() {
    try {
        if (fs.existsSync(USERS_FILE)) {
            const data = fs.readFileSync(USERS_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('加载用户数据失败:', error);
    }

    // 默认用户
    return [
        {
            id: 1,
            username: 'admin',
            password: 'rxy2109#',
            role: 'admin',
            name: '管理员',
            createdAt: new Date().toISOString()
        }
    ];
}

function saveUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

// 初始化用户数据
let users = loadUsers();
saveUsers(users);
console.log('用户数据已初始化:', users.map(u => ({ username: u.username, role: u.role })));

// API: 登录
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            success: false,
            message: '用户名和密码不能为空'
        });
    }

    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: '用户名或密码错误'
        });
    }

    // 生成 JWT Token
    const token = jwt.sign(
        { id: user.id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: '24h' }
    );

    res.json({
        success: true,
        message: '登录成功',
        data: {
            token,
            user: {
                id: user.id,
                username: user.username,
                name: user.name,
                role: user.role
            }
        }
    });
});

// API: 获取当前用户信息（需要 token）
app.get('/api/me', (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: '未授权'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        const user = users.find(u => u.id === decoded.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: '用户不存在'
            });
        }

        res.json({
            success: true,
            data: {
                id: user.id,
                username: user.username,
                name: user.name,
                role: user.role
            }
        });
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Token 无效或已过期'
        });
    }
});

// API: 获取所有用户列表（仅管理员）
app.get('/api/users', (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: '未授权'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        if (decoded.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: '权限不足'
            });
        }

        const safeUsers = users.map(u => ({
            id: u.id,
            username: u.username,
            name: u.name,
            role: u.role,
            createdAt: u.createdAt
        }));

        res.json({
            success: true,
            data: safeUsers
        });
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Token 无效或已过期'
        });
    }
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`✅ 后端服务器已启动：http://localhost:${PORT}`);
    console.log(`📝 API 端点:`);
    console.log(`   POST /api/login - 登录`);
    console.log(`   GET  /api/me - 获取当前用户`);
    console.log(`   GET  /api/users - 获取用户列表（管理员专用）`);
});
