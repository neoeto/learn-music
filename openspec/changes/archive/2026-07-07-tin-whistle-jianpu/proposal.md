## Why

音乐初学者需要一个简洁的在线工具来对照练习哨笛简谱。当前项目是空壳状态，需要从零搭建第一个功能模块：爱尔兰哨笛简谱学习。该模块为后续其他乐器/乐理模块建立技术基础和架构范式。

## What Changes

- 搭建 React + Vite + TypeScript 前端项目骨架
- 建立侧边导航 + 内容区的基础布局框架（为多模块扩展做准备）
- 实现基于 SVG 的简谱渲染引擎（数字 + 八度点 + 节奏线 + 附点）
- 内置 6 首哨笛入门曲目数据（JSON 结构化格式）
- 建立可扩展的曲目数据管理方式（新增曲目只需添加 JSON 文件）

## Capabilities

### New Capabilities
- `jianpu-rendering`: 将结构化 JSON 数据渲染为可视化简谱（SVG），支持八度点、增时线、减时线、附点、休止符
- `score-navigation`: 侧边栏曲目导航，点击切换当前展示的简谱内容
- `score-data`: JSON 格式的简谱数据结构，支持音高、八度、时值、附点、连音等属性

### Modified Capabilities
（无，这是全新项目）

## Impact

- **新增依赖**: React, Vite, TypeScript
- **新增目录**: src/components/, src/data/scores/, src/types/
- **架构约定**: 组件化开发、JSON 数据与视图分离、SVG 渲染简谱
- **后续扩展**: 新增模块只需在 Sidebar 添加导航项 + 在 src/data/scores/ 添加数据文件
