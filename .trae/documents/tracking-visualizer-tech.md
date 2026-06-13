## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A["交互演示区<br/>DemoArea"] --> B["事件监听引擎<br/>EventTracker"]
        B --> C["Zustand Store<br/>事件状态管理"]
        C --> D["事件列表面板<br/>EventPanel"]
        C --> E["元素高亮定位<br/>HighlightOverlay"]
        C --> F["JSON导出模块<br/>ExportManager"]
    end
```

纯前端项目，无需后端服务。所有事件捕获、存储、展示均在浏览器端完成。

## 2. 技术说明

- **前端**：React@18 + TypeScript + Tailwind CSS@3 + Vite
- **初始化工具**：vite-init
- **状态管理**：Zustand（管理捕获的事件列表、过滤状态、高亮元素等）
- **后端**：无
- **数据库**：无（内存状态管理）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 主工作台页面，左侧演示区+右侧事件面板 |

## 4. API定义

无后端API，所有数据在前端内存中处理。

## 5. 核心模块设计

### 5.1 事件监听引擎 (EventTracker)

- 使用事件委托在document级别监听：click、input、scroll、change、focus、blur、submit
- 为每个事件提取：事件类型、目标元素信息（标签名、id、class、data-*属性）、元素XPath路径、时间戳、事件参数
- 通过自定义hook `useEventTracker` 封装监听逻辑

### 5.2 Zustand Store

```typescript
interface TrackedEvent {
  id: string
  type: 'click' | 'input' | 'scroll' | 'change' | 'focus' | 'blur' | 'submit'
  timestamp: number
  target: {
    tagName: string
    id: string
    className: string
    xpath: string
    dataAttributes: Record<string, string>
    textContent: string
  }
  params: Record<string, unknown>
  highlightRect?: DOMRect
}

interface TrackingStore {
  events: TrackedEvent[]
  filter: string | null
  highlightedEventId: string | null
  isTracking: boolean
  addEvent: (event: TrackedEvent) => void
  setFilter: (type: string | null) => void
  highlightEvent: (id: string | null) => void
  toggleTracking: () => void
  clearEvents: () => void
  exportEvents: () => string
}
```

### 5.3 元素高亮模块

- 基于事件中存储的XPath，使用`document.evaluate`定位元素
- 创建绝对定位的高亮覆盖层，带脉冲动画
- 使用`scrollIntoView`将元素滚动到可视区域

### 5.4 JSON导出模块

- 将事件列表格式化为结构化JSON
- 支持复制到剪贴板（Clipboard API）和下载为文件（Blob + URL.createObjectURL）
