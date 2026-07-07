## ADDED Requirements

### Requirement: 简谱数据结构与解析

系统 SHALL 能定义和解析结构化的简谱 JSON 数据，包含音高、八度、时值、附点、休止符等属性。

#### Scenario: 解析有效的简谱 JSON
- **WHEN** 提供一个符合 `JianpuScore` 类型的 JSON 数据
- **THEN** 系统 MUST 正确解析每个音符的 degree、octave、duration、dotted 属性
- **AND** MUST 解析拍号、速度、难度等元信息

#### Scenario: 休止符处理
- **WHEN** JSON 中某个音符标记 `rest: true`
- **THEN** 系统 MUST 渲染为休止符符号（「0」）而非音高数字
- **AND** 休止符 MUST 仍占据正确的时值宽度

---

### Requirement: SVG 简谱渲染引擎

系统 SHALL 能将 JSON 数据渲染为可视化简谱，支持数字、八度点、增时线、减时线、附点等元素。

#### Scenario: 基本数字渲染
- **WHEN** 渲染一个时值为 1 拍的音符（如 `degree: 3, duration: 1`）
- **THEN** 系统 MUST 显示数字「3」占据正确的宽度
- **AND** 音符间 MUST 留有适当间距

#### Scenario: 八度点渲染
- **WHEN** 渲染 `octave: 1` 的音符
- **THEN** 系统 MUST 在数字右上角显示小圆点
- **WHEN** 渲染 `octave: -1` 的音符
- **THEN** 系统 MUST 在数字右下角显示小圆点

#### Scenario: 减时线渲染
- **WHEN** 渲染 `duration: 0.5`（八分音符）的音符
- **THEN** 系统 MUST 在数字下方显示一条减时线
- **WHEN** 渲染 `duration: 0.25`（十六分音符）的音符
- **THEN** 系统 MUST 在数字下方显示两条减时线

#### Scenario: 增时线渲染
- **WHEN** 渲染 `duration: 2`（二分音符）的音符
- **THEN** 系统 MUST 在数字右侧显示一条增时线
- **WHEN** 渲染 `duration: 3` 的音符
- **THEN** 系统 MUST 在数字右侧显示两条增时线

#### Scenario: 附点音符渲染
- **WHEN** 渲染 `dotted: true` 的音符
- **THEN** 系统 MUST 在音符右侧显示附点小圆

#### Scenario: 小节线与小节对齐
- **WHEN** 渲染一个完整的小节
- **THEN** 小节末尾 MUST 显示竖线作为小节线
- **AND** 一个小节内所有音符宽度之和 MUST 与该小节拍数一致
- **AND** 不同小节中相同拍位的音符 MUST 在视觉上纵向对齐

---

### Requirement: 曲目导航与切换

系统 SHALL 提供侧边栏导航，用户可在不同曲目间切换查看。

#### Scenario: 展示曲目列表
- **WHEN** 页面加载后
- **THEN** 侧边栏 MUST 显示所有可用曲目名称列表
- **AND** 当前选中曲目 MUST 高亮显示

#### Scenario: 切换曲目
- **WHEN** 用户点击侧边栏中另一曲目
- **THEN** 内容区 MUST 切换显示该曲目的简谱
- **AND** MUST 更新曲名、拍号、速度、难度等头部信息

---

### Requirement: 曲谱信息展示

系统 SHALL 在内容区头部展示当前曲目的元信息。

#### Scenario: 显示曲目信息
- **WHEN** 选中一个曲目
- **THEN** 系统 MUST 显示曲名、拍号（如 4/4）、速度（如 ♩=90）、难度（星级）
- **AND** 如有 tips 信息，MUST 在内容区底部显示练习提示

---

### Requirement: 内置曲目数据

系统 SHALL 内置 6 首哨笛入门曲目，以 JSON 文件形式管理。

#### Scenario: 曲目列表
- **WHEN** 应用加载
- **THEN** 侧边栏 MUST 展示 6 首曲目：小星星、欢乐颂、玛丽有只小羊羔、茉莉花、友谊地久天长、绿袖子
- **AND** 每首曲目 MUST 有正确的拍号和难度标识

#### Scenario: 数据扩展
- **WHEN** 开发者需要添加新曲目
- **THEN** 只需在 `src/data/scores/` 目录下添加新的 JSON 文件
- **AND** 在索引文件中注册该曲目
- **AND** 侧边栏 MUST 自动展示新曲目（无需修改组件代码）
