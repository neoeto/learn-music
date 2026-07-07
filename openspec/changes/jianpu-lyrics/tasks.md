## 1. 数据模型扩展

- [x] 1.1 在 `src/types/jianpu.ts` 的 Note 接口中新增 `lyric?: string` 和 `lyric2?: string` 字段
- [x] 1.2 创建 `src/utils/solfege.ts` 纯函数：`getSolfege(degree)` 返回固定唱名映射

## 2. 歌词/唱名渲染层

- [x] 2.1 修改 `JianpuNote.tsx`：新增 `displayMode` 和 `isContinuation` prop；根据 displayMode 在音符下方渲染唱名/歌词/空白
- [x] 2.2 修改 `JianpuMeasure.tsx`：检测前一音 `tied` 状态，向 JianpuNote 传递 `isContinuation`；渲染连音弯线 ⌒（SVG path 贝塞尔曲线）
- [x] 2.3 修改 `JianpuRenderer.tsx`：新增 `displayMode` prop；遍历 measures 计算最大歌词行数，动态设置 MEASURE_HEIGHT

## 3. 显示模式切换 UI

- [x] 3.1 修改 `MainContent.tsx`：新增 `displayMode` state（默认 'none'）；在 ScoreHeader 区域添加三段式按钮组（唱名/歌词/隐藏）
- [x] 3.2 添加按钮组基础样式（active 状态高亮、间距）

## 4. 示例数据

- [x] 4.1 为 `twinkle.json`（小星星）所有音符添加 `lyric` 字段，覆盖一字一音和连音场景

## 5. 验证收尾

- [x] 5.1 运行 `npm run build` 确认无类型错误
- [x] 5.2 浏览器实测：三种模式切换正常、连音弯线渲染正确、小节高度自适应
- [x] 5.3 确认其他 12 首无歌词曲目在三种模式下渲染不受影响
