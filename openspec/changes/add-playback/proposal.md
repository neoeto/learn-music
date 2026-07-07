## Why

当前简谱渲染全是静态 SVG，用户只能"看"谱子而听不到实际走向。哨笛简谱的核心价值是帮用户快速学会小曲，但缺少听觉反馈让自学者难以验证自己音准和节奏是否正确。增加一键演奏能力，让每首曲子可即时预览听觉效果，降低学笛门槛。

## What Changes

- 新增 ▶/⏹ 演奏控制按钮，置于 ScoreHeader 区域，点击播放当前曲谱
- 新增 Tone.js 音频引擎，基于 score 数据（degree/octave/duration/dotted/tied/rest + tempo）还原旋律
- 新增 Web Audio 调度逻辑：将 measures 扁平成 note 序列，按 BPM 精确计时发音
- 播放期间三角波 ADSR 包络模拟哨笛音色，休止符静音，连音线合并发声时长
- **无 Breaking Change**——纯新增功能，现有渲染逻辑不受影响

## Capabilities

### New Capabilities

- `audio-playback`: 基于 JianpuScore 数据的播放控制（开始/停止），将音高/时值/Tempo 映射为 Tone.js 调度事件

### Modified Capabilities

（无——本次不变更任何已有能力的需求）

## Impact

- **新增依赖**: `tone@^15.0` (~40KB gzipped)
- **新增文件**: `src/hooks/usePlayback.ts`、`src/utils/pitchMap.ts`、`src/components/PlayButton.tsx`
- **修改文件**: `src/components/ScoreHeader.tsx`（加入播放按钮）、`package.json`（加 Tone.js 依赖）
- **不涉及**: 现有 JianpuRenderer、SVG 数据模型、Sidebar、其他 score 数据文件
