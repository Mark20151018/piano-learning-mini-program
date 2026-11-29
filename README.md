# Piano Learning · 钢琴学习小程序

一个用 **Vite + 原生 JavaScript** 搭建的最基础前端项目。没有框架、没有音频素材，琴键声由浏览器 Web Audio 实时合成。

![Vite](https://img.shields.io/badge/Vite-7.x-646cff?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

## 功能

- 🎹 一个八度的琴键（C4 ~ C5），点击即可弹奏
- ⌨️ 电脑键盘映射：`A S D F G H J K` 对应 `C D E F G A B C`
- ♪ 内置《小星星》示范曲目，可自动演奏
- 🌗 明暗主题切换（会记住你的选择）
- 📱 响应式布局，手机上也能弹

## 快速开始

需要 Node.js 18 及以上版本。

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:5173）
npm run dev

# 构建生产版本，产物在 dist/ 目录
npm run build

# 本地预览构建结果
npm run preview
```

## 目录结构

```
.
├── index.html          # 页面结构与入口
├── public/
│   └── favicon.svg     # 站点图标
├── src/
│   ├── main.js         # 音阶数据、Web Audio 发声、键盘交互
│   └── style.css       # 样式（含明暗主题变量）
└── package.json
```

## 接下来可以做什么

- 增加黑键、低音/高音区，做成完整八十八键
- 接入 MIDI 键盘或麦克风音高识别
- 加入乐谱渲染、节拍器、练习评分
- 把八度数据换成任意调式，做成音阶练习器

## 部署

执行 `npm run build` 后，把 `dist/` 目录上传到任意静态托管平台即可，例如 GitHub Pages、Vercel、Netlify。

## License

MIT
