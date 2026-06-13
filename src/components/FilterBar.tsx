import { useTrackingStore, EVENT_TYPE_CONFIG, type EventType } from '@/store/trackingStore'
import { MousePointer2, Keyboard, ArrowUpDown, RefreshCw, Eye, EyeOff, Send } from 'lucide-react'

const EVENT_ICONS: Record<EventType, React.ReactNode> = {
  click: <MousePointer2 size={12} />,
  input: <Keyboard size={12} />,
  scroll: <ArrowUpDown size={12} />,
  change: <RefreshCw size={12} />,
  focus: <Eye size={12} />,
  blur: <EyeOff size={12} />,
  submit: <Send size={12} />,
}

export default function FilterBar() {
  const filter = useTrackingStore((s) => s.filter)
  const setFilter = useTrackingStore((s) => s.setFilter)
  const events = useTrackingStore((s) => s.events)

  const typeCounts = events.reduce<Record<string, number>>((acc, e) => {
    acc[e.type] = (acc[e.type] || 0) + 1
    return acc
  }, {})

  return (
    <div className="flex flex-wrap gap-1.5">
      <button
        onClick={() => setFilter(null)}
        className={`rounded-md px-2.5 py-1 font-code text-xs transition-all ${
          filter === null
            ? 'bg-accent/20 text-accent ring-1 ring-accent/30'
            : 'bg-base-700/50 text-gray-400 hover:bg-base-600 hover:text-gray-300'
        }`}
      >
        全部 {events.length > 0 && <span className="ml-1 opacity-60">{events.length}</span>}
      </button>
      {(Object.keys(EVENT_TYPE_CONFIG) as EventType[]).map((type) => {
        const config = EVENT_TYPE_CONFIG[type]
        const count = typeCounts[type] || 0
        const isActive = filter === type

        return (
          <button
            key={type}
            onClick={() => setFilter(isActive ? null : type)}
            className={`flex items-center gap-1 rounded-md px-2.5 py-1 font-code text-xs transition-all ${
              isActive
                ? `${config.bgColor} ${config.color} ring-1 ring-current/30`
                : 'bg-base-700/50 text-gray-500 hover:bg-base-600 hover:text-gray-400'
            }`}
          >
            {EVENT_ICONS[type]}
            {config.label}
            {count > 0 && <span className="ml-0.5 opacity-60">{count}</span>}
          </button>
        )
      })}
    </div>
  )
}
