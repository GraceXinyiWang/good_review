# 无需Git的部署指南

看起来你的电脑上没有安装Git，不用担心！我们有更简单的方法来部署你的网站。

## 🌟 最简单的方法：Netlify Drop

这是不需要安装任何软件的最快方法：

1. **打开浏览器**，访问：https://app.netlify.com/drop

2. **拖拽你的网站文件夹**
   - 找到桌面上的 `pengpeng-auto-review` 文件夹
   - 直接拖拽到打开的网页上

3. **等待部署完成**
   - 几秒钟后，你会得到一个类似 `https://brilliant-pengpeng-123456.netlify.app` 的链接
   - 这个链接可以直接分享给任何人

## 🚀 其他无Git部署方法

### 方法2：使用Vercel

1. 访问：https://vercel.com
2. 点击 "New Project"
3. 选择 "Upload"
4. 拖拽 `pengpeng-auto-review` 文件夹
5. 获得免费链接

### 方法3：使用Surge

1. 打开命令提示符
2. 运行：`npm install -g surge`（需要安装Node.js）
3. 进入你的网站文件夹：`cd c:\Users\31889\Desktop\pengpeng-auto-review`
4. 运行：`surge`
5. 按照提示设置邮箱和密码
6. 获得免费链接

### 方法4：使用本地服务器

如果你只是想在本地测试，可以使用以下方法：

1. **使用VS Code的Live Server扩展**
   - 安装VS Code
   - 安装Live Server扩展
   - 右键点击 `index.html` 文件，选择 "Open with Live Server"

2. **使用Python（如果已安装）**
   - 打开命令提示符
   - 进入你的网站文件夹：`cd c:\Users\31889\Desktop\pengpeng-auto-review`
   - 运行：`python -m http.server 8000`
   - 在浏览器中访问：http://localhost:8000

3. **直接打开HTML文件**
   - 找到 `index.html` 文件
   - 双击打开（可能某些功能受限）

## 📋 推荐步骤

1. 优先尝试 **Netlify Drop** 方法，最简单快捷
2. 如果需要更稳定的链接，可以尝试 **Vercel**
3. 如果你熟悉命令行，可以使用 **Surge**

## ❓ 遇到问题？

如果部署过程中遇到问题，可以：
- 检查文件夹是否包含所有必要文件（index.html, styles.css, script.js）
- 确保文件路径中没有中文或特殊字符
- 尝试使用其他浏览器

需要更多帮助，请随时告诉我！