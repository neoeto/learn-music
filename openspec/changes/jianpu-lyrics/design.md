## Context

music-lab 项目的简谱渲染引擎已实现基于 SVG 的 Note → Measure → Renderer 三层组件架构。当前数据模型（`Note` 类型）仅包含音高、时值、装饰等音乐属性，无歌词/唱名字段。渲染管线通过 props 逐层透传，组件边界清晰。

## Goals / Non-Goals

**Goals:**
- 在音符下方逐字显示歌词或唱名
- 三种显示模式（唱名/歌词/隐藏），用户可切换
- 支持多行歌词（第一行 + 第二行）
- 连音拖音自动显示延音弯线 ⌒
- 小节高度根据显示内容自适应
- 完全向后兼容，现有数据和渲染不受影响

**Non-Goals:**
- 音频播放同步高亮
- 歌词编辑/导入功能
- 移动端适配
- 首调/移调唱名计算（固定 D 调项目下无需）

## Decisions

### 1. 歌词粒度：逐字对应（per-note）

为每个 Note 新增可选的 `lyric?: string` 和 `lyric2?: string` 字段。
替代方案 per-measure（逐句）无法精确对齐多字少字的情况，独立歌词轨过于复杂。逐字对应在中文一字一音场景下映射最自然。

### 2. 唱名映射：实时计算，不存数据

固定唱名映射由 degree 决定：`1→do, 2→re, 3→mi, 4→fa, 5→sol, 6→la, 7→si`。
不存 `solfege` 字段的原因：项目固定 D 调，映射确定性 100%，存储是冗余。计算逻辑内聚为纯函数 `getSolfege(degree)`。

### 3. 渲染方式：SVG <text> 内嵌

歌词/唱名用 SVG `<text>` 渲染在音符数字下方，和现有音符同层。
不选 HTML 叠加层的原因：现有架构已是纯 SVG，保持一致性；歌词定位依赖音符 x 坐标，SVG 内嵌无需额外坐标换算。

### 4. 连音延音线：弯线 ⌒ SVG Path

当 note[i-1].tied === true 时，note[i] 的歌词/唱名显示为空，并在两个音之间绘制一条下凹的贝塞尔曲线（smile shape）。曲线从上一音歌词位置连到当前音歌词位置。
弧高 ~8px，控制点在弦的中点上方。

### 5. 显示模式切换：三段式按钮组

MainContent 中维护 `displayMode: 'solfege' | 'lyrics' | 'none'` state，通过 props 透传到 Renderer → Measure → Note。
按钮组放在 ScoreHeader 右侧，三个选项：🎵唱名 / 📝歌词 / 🚫隐藏。

### 6. 高度自适应：Renderer 统一计算

Renderer 遍历全曲所有 measure，检查 lyric 和 lyric2 字段决定最大行数：
- none: MEASURE_HEIGHT = 70
- solfege 或 lyrics (1行): MEASURE_HEIGHT = 90
- lyrics (2行): MEASURE_HEIGHT = 110

同一曲目所有 measure 使用相同高度，保证对齐。

## Risks / Trade-offs

- **SVG 中文字体渲染** → 歌词依赖系统字体，不同 OS 可能有差异。缓解：指定 font-family fallback（sans-serif），中文系统均有保障。
- **连音弯线定位** → 需要知道前后两个音的 x 坐标和 y 坐标。缓解：在 JianpuMeasure 层面计算，将 arc path 作为一个 group 渲染在歌词层下方。
- **measure 高度统一** → 少数有 lyric2 的 measure 会拉升整曲高度。缓解：这是预期行为——保证所有 measure 视觉对齐比节省 20px 更重要。
