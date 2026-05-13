# FootSkill AI - 足球训练姿态分析

专业的足球训练姿态分析Web应用，使用MediaPipe AI技术进行动作检测和分析。

## 功能特性

- ⚽ 支持射门、传球、带球三种动作分析
- 📊 分阶段详细评分和问题诊断
- 💡 针对性改进建议
- 🔒 完全本地处理，保护隐私
- 📱 PWA支持，可离线使用

## 快速开始

### 在线使用（推荐）

访问部署后的URL即可使用（首次需要网络，之后可离线）。

### 本地运行

```bash
# Python
python3 -m http.server 8080

# Node.js
npx http-server -p 8080
```

然后访问: `http://localhost:8080/football-analyzer.html`

## 使用说明

1. 上传训练视频（MP4/MOV格式，5-30秒）
2. 选择动作类型（射门/传球/带球）
3. 点击"开始分析"
4. 查看详细分析报告

## 拍摄建议

- ✅ 光线充足
- ✅ 全身画面
- ✅ 背景简洁
- ✅ 正面或侧面拍摄

## 技术栈

- MediaPipe Pose - 姿态检测
- Vanilla JavaScript - 零依赖
- Service Worker - 离线支持
- PWA - 可安装到桌面

## 部署

本项目可部署到任何静态托管服务：
- GitHub Pages（推荐）
- Netlify
- Vercel
- Cloudflare Pages

## 许可证

MIT License
