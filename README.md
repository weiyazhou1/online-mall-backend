# 在线购物商城 - 后端 API 服务

## 项目简介

这是一个完整的在线购物商城后端API服务，采用 Node.js + Express + MongoDB 架构，提供商品管理、用户认证、购物车、订单管理等核心功能。

## 技术栈

- **运行环境**: Node.js
- **Web 框架**: Express.js
- **数据库**: MongoDB
- **认证**: JWT (JSON Web Token)
- **密码加密**: bcryptjs

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env`：

```bash
cp .env.example .env
```

修改 `.env` 中的配置信息：

```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/online-mall
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRE=7d
```

### 3. 启动服务

**开发模式**（需要 nodemon）：

```bash
npm run dev
```

**生产模式**：

```bash
npm start
```

### 4. 验证服务

打开浏览器访问：`http://localhost:5000/api/health`

若返回 `{"status":"Server is running"}` 表示服务启动成功。

## API 文档

### 认证相关

#### 用户注册

```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

响应：
```json
{
  "message": "注册成功",
  "token": "eyJhbGc...",
  "user": {
    "id": "...",
    "username": "testuser",
    "email": "test@example.com",
    "role": "user"
  }
}
```

#### 用户登录

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

#### 验证令牌

```http
GET /api/auth/verify
Authorization: Bearer <token>
```

### 商品相关

#### 获取商品列表

```http
GET /api/products?page=1&limit=12&category=electronics&search=phone
```

#### 获取单个商品

```http
GET /api/products/:id
```

#### 获取分类列表

```http
GET /api/products/categories
```

#### 创建商品（管理员）

```http
POST /api/products
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "商品名称",
  "description": "商品描述",
  "price": 99.99,
  "category": "electronics",
  "stock": 100
}
```

### 购物车相关

#### 获取购物车

```http
GET /api/cart
Authorization: Bearer <token>
```

#### 添加到购物车

```http
POST /api/cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "...",
  "quantity": 1
}
```

#### 更新购物车项

```http
PUT /api/cart/update
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "...",
  "quantity": 2
}
```

#### 从购物车删除

```http
POST /api/cart/remove
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "..."
}
```

#### 清空购物车

```http
POST /api/cart/clear
Authorization: Bearer <token>
```

### 订单相关

#### 创建订单

```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "shippingAddress": {
    "fullName": "收货人",
    "phone": "13800138000",
    "address": "北京市朝阳区xxx",
    "city": "北京",
    "postalCode": "100000"
  }
}
```

#### 获取用户订单

```http
GET /api/orders
Authorization: Bearer <token>
```

#### 获取订单详情

```http
GET /api/orders/:id
Authorization: Bearer <token>
```

#### 更新订单状态（管理员）

```http
PUT /api/orders/:id/status
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "status": "shipped"
}
```

状态值：`pending`, `processing`, `shipped`, `delivered`, `cancelled`

#### 取消订单

```http
PUT /api/orders/:id/cancel
Authorization: Bearer <token>
```

### 用户相关

#### 获取用户信息

```http
GET /api/users/profile
Authorization: Bearer <token>
```

#### 更新用户信息

```http
PUT /api/users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "username": "newusername",
  "phone": "13800138000",
  "address": "北京市朝阳区xxx"
}
```

#### 修改密码

```http
PUT /api/users/password
Authorization: Bearer <token>
Content-Type: application/json

{
  "oldPassword": "oldpass123",
  "newPassword": "newpass123"
}
```

## 项目结构

```
online-mall-backend/
├── src/
│   ├── config/           # 配置文件
│   │   ├── database.js   # 数据库连接
│   │   └── env.js        # 环境变量
│   ├── models/           # 数据模型
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Cart.js
│   ├── routes/           # 路由
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── users.js
│   ├── controllers/      # 控制器
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   └── userController.js
│   ├── middleware/       # 中间件
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── utils/            # 工具函数
│   │   ├── jwt.js
│   │   └── validators.js
│   └── app.js            # Express 应用
├── server.js             # 服务器入口
├── .env.example          # 环境变量示例
├── .gitignore            # Git 忽略文件
├── package.json
└── README.md
```

## 注意事项

1. **MongoDB 数据库**：确保已安装 MongoDB 或使用 MongoDB Atlas 云服务
2. **JWT 密钥**：在生产环境中必须更改 `JWT_SECRET`
3. **CORS 配置**：根据前端地址修改 CORS 设置
4. **数据验证**：所有输入数据都经过验证，生产环境建议增强验证逻辑
5. **错误处理**：使用统一的错误处理中间件

## 与前端对接

前端项目地址：[online-mall-frontend](https://github.com/weiyazhou1/online-mall-frontend)

前端配置后端 API 地址在 `.env` 文件中：

```
REACT_APP_API_URL=http://localhost:5000/api
```

## 常见问题

### 1. MongoDB 连接失败

检查 MongoDB 是否运行，确认连接字符串正确。

### 2. 跨域问题

CORS 已在 `src/app.js` 中配置，允许所有来源。生产环境应限制来源。

### 3. Token 过期

默认 Token 有效期为 7 天，过期后需重新登录。

## 许可证

MIT
