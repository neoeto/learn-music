## ADDED Requirements

### Requirement: Note 数据结构支持歌词
Note 类型 SHALL 支持 `lyric?: string` 和 `lyric2?: string` 可选字段，分别表示第一行和第二行歌词。

#### Scenario: 有歌词的音符
- **WHEN** Note 对象包含 `lyric: "闪"` 字段
- **THEN** 渲染时音符下方显示对应歌词文字

#### Scenario: 无歌词的音符
- **WHEN** Note 对象不包含 `lyric` 字段
- **THEN** 渲染时不显示任何歌词内容，不影响音符渲染

#### Scenario: 多行歌词
- **WHEN** Note 同时包含 `lyric: "一闪一闪"` 和 `lyric2: "满天都是"`
- **THEN** 渲染时音符下方依次显示两行文字

### Requirement: 唱名实时映射
系统 SHALL 根据 Note.degree 自动计算固定唱名（1=do, 2=re, 3=mi, 4=fa, 5=sol, 6=la, 7=si）。

#### Scenario: degree 为 1
- **WHEN** Note.degree = 1
- **THEN** 唱名模式下显示 "do"

#### Scenario: degree 为 5
- **WHEN** Note.degree = 5
- **THEN** 唱名模式下显示 "sol"

#### Scenario: 休止符
- **WHEN** Note.rest = true
- **THEN** 不显示任何唱名或歌词

### Requirement: 三种显示模式切换
系统 SHALL 支持 `solfege`（唱名）、`lyrics`（歌词）、`none`（隐藏）三种显示模式，并提供 UI 控件切换。

#### Scenario: 切换到唱名模式
- **WHEN** 用户点击「唱名」按钮
- **THEN** 所有音符下方显示对应唱名，按钮高亮

#### Scenario: 切换到歌词模式
- **WHEN** 用户点击「歌词」按钮
- **THEN** 有歌词的音符下方显示歌词，无歌词的音符下方为空

#### Scenario: 切换到隐藏模式
- **WHEN** 用户点击「隐藏」按钮
- **THEN** 所有音符下方无任何文字，恢复纯简谱显示

#### Scenario: 根状态为隐藏
- **WHEN** 页面初始加载
- **THEN** 默认 displayMode = 'none'，不影响现有用户体验

### Requirement: 连音拖音延音线
当音符通过 `tied` 连接时，系统 SHALL 在拖音的第二音及之后的位置显示弯线 ⌒ 作为延音标记，且不在拖音上重复显示歌词或唱名。

#### Scenario: 歌词模式下的连音
- **WHEN** note[0].lyric = "闪" 且 note[0].tied = true，note[1].tied = false
- **THEN** note[0] 下方显示 "闪"，note[1] 下方显示延音弯线 ⌒

#### Scenario: 唱名模式下的连音
- **WHEN** note[0].degree = 1 且 note[0].tied = true，note[1].degree = 1
- **THEN** note[0] 下方显示 "do"，note[1] 下方显示延音弯线 ⌒

#### Scenario: 三连音
- **WHEN** 三个音符依次 tied
- **THEN** 第一个音符显示歌词/唱名，第二、三个音符均显示延音弯线

### Requirement: 小节高度自适应
系统 SHALL 根据当前显示模式和歌词行数自动调整 measure 高度。

#### Scenario: 隐藏模式
- **WHEN** displayMode = 'none'
- **THEN** 所有 measure 高度 = 70px

#### Scenario: 唱名模式
- **WHEN** displayMode = 'solfege'
- **THEN** 所有 measure 高度 = 90px

#### Scenario: 歌词模式单行
- **WHEN** displayMode = 'lyrics' 且曲目无 lyric2
- **THEN** 所有 measure 高度 = 90px

#### Scenario: 歌词模式双行
- **WHEN** displayMode = 'lyrics' 且任意 measure 存在 lyric2
- **THEN** 所有 measure 高度 = 110px

### Requirement: 向后兼容性
新增歌词功能 SHALL 对现有数据和渲染逻辑零破坏。

#### Scenario: 旧数据无歌词
- **WHEN** 曲目 JSON 中 Note 无 lyric 字段
- **THEN** 唱名模式正常工作；歌词模式无文字显示；渲染结果和不加歌词功能时一致

#### Scenario: 现有曲目不受影响
- **WHEN** displayMode 为默认值 'none'
- **THEN** 所有现有曲目的视觉呈现和功能与变更前完全相同
