## 1. 项目骨架搭建

- [ ] 1.1 初始化 Vite + React + TypeScript 项目（`npm create vite@latest` 或手动配置）
- [ ] 1.2 配置 tsconfig.json 和 vite.config.ts
- [ ] 1.3 建立目录结构：src/components/、src/data/scores/、src/types/、src/assets/
- [ ] 1.4 验证开发服务器可启动（`npm run dev`）

## 2. 类型定义与数据结构

- [ ] 2.1 定义 `Note`、`Measure`、`JianpuScore` TypeScript 类型（src/types/jianpu.ts）
- [ ] 2.2 创建 6 首曲目的 JSON 数据文件（src/data/scores/）
- [ ] 2.3 创建曲目索引文件（src/data/scores/index.ts），导出所有曲目
- [ ] 2.4 验证 JSON 数据通过 TypeScript 类型检查

## 3. 基础布局框架

- [ ] 3.1 实现 App 组件：侧边栏 + 内容区 flex 布局
- [ ] 3.2 实现 Sidebar 组件：模块导航 + 曲目列表
- [ ] 3.3 实现 MainContent 组件：头部信息 + 简谱渲染区
- [ ] 3.4 实现 ScoreHeader 组件：曲名、拍号、速度、难度
- [ ] 3.5 添加基础样式（简洁清爽风格，白底 + 适当间距）

## 4. SVG 简谱渲染引擎

- [ ] 4.1 实现 Note 组件：数字渲染 + 八度点定位
- [ ] 4.2 实现减时线渲染（duration < 1 时数字下方加线）
- [ ] 4.3 实现增时线渲染（duration > 1 时数字右侧加线）
- [ ] 4.4 实现附点渲染（dotted 音符右侧小圆）
- [ ] 4.5 实现休止符渲染（rest 时显示「0」）
- [ ] 4.6 实现 Measure 组件：小节容器 + 小节线 + 拍数对齐
- [ ] 4.7 实现 JianpuRenderer 组件：遍历 measures 渲染完整乐谱
- [ ] 4.8 实现时值宽度映射逻辑（duration → 像素宽度）

## 5. 交互与完善

- [ ] 5.1 实现曲目切换：点击侧边栏切换内容区显示
- [ ] 5.2 实现当前曲目高亮状态
- [ ] 5.3 实现 Tips 组件：底部练习提示
- [ ] 5.4 整体视觉调优（间距、字号、颜色）
- [ ] 5.5 验证所有 6 首曲目正确渲染

## 6. 验证收尾

- [ ] 6.1 运行 `npm run build` 确认无类型错误
- [ ] 6.2 浏览器实测所有曲目渲染效果
- [ ] 6.3 确认侧边栏切换功能正常
- [ ] 6.4 更新 openspec config.yaml 补充项目上下文（技术栈等）
