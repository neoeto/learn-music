## Why

当前简谱渲染引擎只能显示音符数字，学习者无法对照歌词或唱名来练习。对于哨笛初学者来说，简谱的核心价值在于「边看边唱」——需要同时看到歌词（知道唱什么）和唱名（知道音高是什么）。此功能让简谱从「冰冷的数字」变成「可练习的乐谱」。

## What Changes

- 数据结构：Note 新增 `lyric?` 和 `lyric2?` 可选字段，支持逐字歌词和第二行歌词（多声部）
- 三种显示模式：唱名（do/re/mi）、歌词（汉字/音节）、隐藏（仅音符）
- 拖音（连音）在第二音起显示弯线 ⌒ 连接
- 唱名由 degree 实时映射（固定唱名：1=do, 2=re, 3=mi, 4=fa, 5=sol, 6=la, 7=si），无需额外数据录入
- 三段式切换按钮组（唱名 / 歌词 / 隐藏）放在谱面头部
- 小节高度根据显示模式自适应（70px / 90px / 110px）
- 以《小星星》为示例曲目录入歌词数据，验证效果

## Capabilities

### New Capabilities
- `jianpu-lyrics`: 在简谱音符下方显示歌词或唱名，支持三种显示模式切换、多行歌词、连音延音线

### Modified Capabilities
（无。歌词是新能力，不改变现有 jianpu-rendering 的任何行为约定）

## Impact

- **数据结构**: `src/types/jianpu.ts` — Note 接口新增 2 个可选字段，向后兼容
- **渲染引擎**: JianpuNote / JianpuMeasure / JianpuRenderer — 新增 displayMode prop 透传链
- **布局**: MainContent 新增切换控件 + state；SVG 高度按模式自适应
- **数据**: `twinkle.json` 新增歌词字段作为示例
- **依赖**: 无新增依赖
- **破坏性**: 无。`lyric` 和 `lyric2` 为可选字段，所有现有数据和渲染逻辑不受影响
