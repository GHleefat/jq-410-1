import { useTrackingStore, EVENT_TYPE_CONFIG, type EventType, type TrackedEvent } from '@/store/trackingStore'
import { ChevronDown, ChevronRight, MousePointer2, Keyboard, ArrowUpDown, RefreshCw, Eye, EyeOff, Send, Crosshair } from 'lucide-react'
import { useState } from 'react'

const EVENT_ICONS: Record<EventType, React.ReactNode> = {
  click: <MousePointer2 size={13} />,
  input: <Keyboard size={13} />,
  scroll: <ArrowUpDown size={13} />,
  change: <RefreshCw size={13} />,
  focus: <Eye size={13} />,
  blur: <EyeOff size={13} />,
  submit: <Send size={13} />,
}

function formatTime(ts: number): string {
  const d = new Date(ts)
  return d.toLocaleTimeString('zh-CN', { hour12: false }) + '.' + String(d.getMilliseconds()).padStart(3, '0')
}

function formatParams(params: Record<string, unknown>): string {
  return Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${k}: ${typeof v === 'object' ? JSON.stringify(v) : String(v)}`)
    .join(' | ')
}

function ParamsDetail({ params }: { params: Record<string, unknown> }) {
  const entries = Object.entries(params).filter(([, v]) => v !== undefined && v !== '')
  if (entries.length === 0) return <span className="text-gray-600 italic">无参数</span>

  return (
    <div className="space-y-0.5">
      {entries.map(([key, value]) => (
        <div key={key} className="flex gap-2 font-code text-xs">
          <span className="text-violet shrink-0">{key}</span>
          <span className="text-gray-500">=</span>
          <span className="text-accent break-all">
            {typeof value === 'object' ? JSON.stringify(value) : String(value)}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function EventCard({ event }: { event: TrackedEvent }) {
  const [expanded, setExpanded] = useState(false)
  const highlightEvent = useTrackingStore((s) => s.highlightEvent)
  const highlightedEventId = useTrackingStore((s) => s.highlightedEventId)
  const config = EVENT_TYPE_CONFIG[event.type]
  const isHighlighted = highlightedEventId === event.id

  const handleLocate = () => {
    highlightEvent(event.id)
  }

  return (
    <div
      className={`group rounded-lg border transition-all animate-slide-in ${
        isHighlighted
          ? 'border-amber/40 bg-amber/5'
          : 'border-base-600/40 bg-base-800/60 hover:border-base-500/60 hover:bg-base-700/40'
      }`}
    >
      <div className="flex items-start gap-2.5 p-2.5">
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-0.5 text-gray-600 transition-colors hover:text-gray-400"
        >
          {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-code text-[10px] font-medium ${config.bgColor} ${config.color}`}
            >
              {EVENT_ICONS[event.type]}
              {config.label}
            </span>
            <span className="font-code text-[10px] text-gray-600">{formatTime(event.timestamp)}</span>
          </div>

          <div className="font-code text-xs text-gray-400 truncate">
            {event.target.tagName}
            {event.target.id && <span className="text-sky">#{event.target.id}</span>}
            {event.target.className && (
              <span className="text-violet opacity-60">.{event.target.className.split('.').slice(0, 2).join('.')}</span>
            )}
          </div>

          {!expanded && event.params && Object.keys(event.params).length > 0 && (
            <div className="mt-1 font-code text-[10px] text-gray-600 truncate">
              {formatParams(event.params)}
            </div>
          )}
        </div>

        <button
          onClick={handleLocate}
          className="shrink-0 rounded-md p-1.5 text-gray-600 opacity-0 transition-all hover:bg-amber/10 hover:text-amber group-hover:opacity-100"
          title="定位元素"
        >
          <Crosshair size={14} />
        </button>
      </div>

      {expanded && (
        <div className="border-t border-base-600/30 px-3 pb-2.5 pt-2 animate-fade-in">
          <div className="mb-2">
            <div className="mb-1 text-[10px] font-medium uppercase tracking-wider text-gray-600">XPath</div>
            <div className="font-code text-[10px] break-all text-gray-500">{event.target.xpath}</div>
          </div>

          {event.target.dataAttributes && Object.keys(event.target.dataAttributes).length > 0 && (
            <div className="mb-2">
              <div className="mb-1 text-[10px] font-medium uppercase tracking-wider text-gray-600">Data Attributes</div>
              <div className="space-y-0.5">
                {Object.entries(event.target.dataAttributes).map(([k, v]) => (
                  <div key={k} className="font-code text-[10px]">
                    <span className="text-amber">{k}</span>
                    <span className="text-gray-600">=</span>
                    <span className="text-accent">"{v}"</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {event.target.textContent && (
            <div className="mb-2">
              <div className="mb-1 text-[10px] font-medium uppercase tracking-wider text-gray-600">Text</div>
              <div className="font-code text-[10px] text-gray-500 truncate">{event.target.textContent}</div>
            </div>
          )}

          <div>
            <div className="mb-1 text-[10px] font-medium uppercase tracking-wider text-gray-600">Params</div>
            <ParamsDetail params={event.params} />
          </div>
        </div>
      )}
    </div>
  )
}
