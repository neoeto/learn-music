## Context

music-lab 是一个 React + TypeScript + Vite 应用，用 SVG 渲染 D 调哨笛简谱。当前所有 12 首曲子以 JSON 数据存储，包含完整的音高（degree 1-7 + octave -1/0/1）、时值（duration in quarter-note units）、附点、连音线、休止符和 BPM 信息。渲染层（JianpuRenderer → JianpuMeasure → JianpuNote）已成熟稳定，但完全没有音频能力。

浏览器端音频方案选择：Tone.js 提供成熟的调度抽象（Transport、Synth、精确计时），比裸 Web Audio API 更适合"按时间序列调度音符"的场景。

## Goals / Non-Goals

**Goals:**
- 在 ScoreHeader 区域增加 ▶/⏹ 按钮，一键播放/停止当前曲谱
- 将 JianpuScore 数据模型完整映射为可听音频（音高、时值、附点、连音、休止符、BPM）
- 使用 Tone.js 作为音频引擎，零配置开箱即用
- 播放结束后自动回到停止状态

**Non-Goals:**
- 不实现音符实时高亮/视觉跟随（后续迭代）
- 不实现暂停/进度拖拽/速度调节（后续迭代）
- 不引入真实采样音频（合成音色足够）
- 不处理变音记号（当前 12 首曲子均无变音，类型预留给未来）

## Decisions

### 1. 音频引擎：Tone.js vs 裸 Web Audio API

**选择：Tone.js**

| 维度 | Tone.js | 裸 Web Audio |
|------|---------|-------------|
| 调度 | Tone.now() + triggerAttackRelease 一行搞定 | 手动管理 AudioContext.currentTime + setTimeout |
| 包络 | Synth 内置 ADSR | 手动 GainNode 编程 |
| 依赖 | ~40KB | 0 |
| 维护 | 社区活跃 | 自己维护 |

Tone.js 的 `triggerAttackRelease(freq, duration, when)` 完美匹配"按时间序列调度音符"的需求，代码量显著少于裸 API。40KB 对本项目可接受。

### 2. 音高映射算法

D 大调自然音阶，degree → 半音偏移：

```
degree:  1   2   3   4   5   6   7
semitone: 0   2   4   5   7   9   11   (D E F# G A B C#)

freq = baseFreq × 2^((semitone[degree-1] + octave × 12) / 12)
```

baseFreq = D5 (587.33 Hz)。Tone.js 的 Synth 可直接接受频率（Hz）或音符名（如 "D5"），两种都行，频率更直观。

### 3. 连音线处理策略

连音线（tied: true）意味着"不重新触发，延长前音"。实现方式：遍历时维护一个 `pendingDuration` 累加器，遇到非连音/休止符时一次性 `triggerAttackRelease` 总时长。

```
遍历 notes:
  if tied: pendingDuration += note.duration; continue
  if rest:  flush pending; advance clock; continue
  else:     flush pending (triggerAttackRelease); advance clock
```

### 4. 组件结构

```
ScoreHeader.tsx  ← 加入 <PlayButton />
    └── PlayButton.tsx  ← UI 按钮 + 状态指示
            └── usePlayback(score)  ← hook: 调度逻辑
                    └── pitchMap.ts  ← degree/octave → Hz
```

`usePlayback` hook 暴露 `{ isPlaying, play, stop }`，PlayButton 消费它。

### 5. 播放状态管理

播放状态放在 `MainContent` 组件的 `useState` 中（或 usePlayback hook 内部），不需要全局状态。每次切换曲子时自动停止当前播放。

## Risks / Trade-offs

- [浏览器自动播放策略] → 必须由用户点击触发 Tone.start()，PlayButton 天然满足
- [Tone.js 首次加载延迟] → 懒加载 `import('tone')` 或放在 main bundle 中（40KB 可接受，不懒加载）
- [连音线跨小节] → 扁平化所有 measures 后统一处理，天然支持跨小节连音
- [快速切换曲子] → 切换时调用 stop() 清理 Tone.js 调度，避免重叠播放
