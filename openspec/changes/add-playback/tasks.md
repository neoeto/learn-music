## 1. 依赖与基础设施

- [x] 1.1 安装 `tone` 依赖（`npm install tone`）

## 2. 音高映射工具

- [x] 2.1 创建 `src/utils/pitchMap.ts`：实现 `degreeToFrequency(degree: ScaleDegree, octave: OctaveShift): number`，D 大调 baseFreq = D5 (587.33 Hz)

## 3. 播放调度 Hook

- [x] 3.1 创建 `src/hooks/usePlayback.ts`：暴露 `{ isPlaying, play, stop }` 接口
- [x] 3.2 实现 `flattenNotes(score)`：将 `Measure[]` 拍平为 `Note[]`
- [x] 3.3 实现调度逻辑：遍历音序，处理 rest（静音推进）、tied（累加时长不重触发）、dotted（×1.5），逐个 `synth.triggerAttackRelease(freq, dur, when)`
- [x] 3.4 实现 stop()：停止并清理 Tone.js 调度
- [x] 3.5 实现播放结束自动回到停止状态

## 4. UI 组件

- [x] 4.1 创建 `src/components/PlayButton.tsx`：显示 ▶/⏹ 状态切换的按钮
- [x] 4.2 修改 `src/components/ScoreHeader.tsx`：引入 PlayButton，传入当前 score

## 5. 集成验证

- [x] 5.1 在 `MainContent.tsx` 中接入播放状态，切换曲子时自动停止（usePlayback 内部 useEffect([score.id]) 已实现，无需额外改动）
- [ ] 5.2 手动验证：至少测试 3 首不同难度曲目（小星星、欢乐颂、梁祝），确认音高/时值/连音/休止符正确（需在浏览器中手动确认）
- [x] 5.3 确认 TypeScript 编译无报错、无新增 lint 错误
