import { useTrackingStore } from '@/store/trackingStore'
import FilterBar from './FilterBar'
import EventCard from './EventCard'
import { Trash2, Download, Copy, Play, Pause, Zap } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export default function EventPanel() {
  const events = useTrackingStore((s) => s.events)
  const filter = useTrackingStore((s) => s.filter)
  const isTracking = useTrackingStore((s) => s.isTracking)
  const toggleTracking = useTrackingStore((s) => s.toggleTracking)
  const clearEvents = useTrackingStore((s) => s.clearEvents)
  const exportJSON = useTrackingStore((s) => s.exportJSON)
  const [showExportMenu, setShowExportMenu] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const exportMenuRef = useRef<HTMLDivElement>(null)

  const filteredEvents = filter ? events.filter((e) => e.type === filter) : events

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [events.length])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setShowExportMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2000)
  }

  const handleCopyJSON = async () => {
    const json = exportJSON()
    await navigator.clipboard.writeText(json)
    showToast('已复制到剪贴板')
    setShowExportMenu(false)
  }

  const handleDownloadJSON = () => {
    const json = exportJSON()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `tracklens-events-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('JSON 文件已下载')
    setShowExportMenu(false)
  }

  return (
    <div
      data-tracking-panel
      className="flex h-full flex-col border-l border-base-600/40 bg-base-900/95 backdrop-blur-sm"
    >
      <div className="shrink-0 border-b border-base-600/30 p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-accent" />
            <h2 className="font-code text-sm font-semibold text-gray-200">Event Log</h2>
            <span className="rounded-full bg-accent/10 px-2 py-0.5 font-code text-[10px] text-accent">
              {events.length}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleTracking}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-code text-xs transition-all ${
                isTracking
                  ? 'bg-accent/10 text-accent hover:bg-accent/20'
                  : 'bg-rose/10 text-rose hover:bg-rose/20'
              }`}
            >
              {isTracking ? <Play size={12} /> : <Pause size={12} />}
              {isTracking ? '监听中' : '已暂停'}
            </button>
          </div>
        </div>

        <FilterBar />
      </div>

      <div ref={listRef} className="flex-1 overflow-y-auto p-3 space-y-2">
        {filteredEvents.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="mb-3 rounded-full bg-base-700/50 p-4">
              <MousePointerIcon />
            </div>
            <p className="font-code text-xs text-gray-600">
              {events.length === 0 ? '在左侧区域操作以捕获事件' : '当前过滤条件下无事件'}
            </p>
          </div>
        ) : (
          filteredEvents.map((event) => <EventCard key={event.id} event={event} />)
        )}
      </div>

      <div className="shrink-0 border-t border-base-600/30 p-3">
        <div className="flex items-center gap-2">
          <button
            onClick={clearEvents}
            disabled={events.length === 0}
            className="flex items-center gap-1.5 rounded-md bg-base-700/50 px-3 py-2 font-code text-xs text-gray-400 transition-all hover:bg-base-600 hover:text-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Trash2 size={12} />
            清空
          </button>

          <div className="relative flex-1" ref={exportMenuRef}>
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              disabled={events.length === 0}
              className="flex w-full items-center justify-center gap-1.5 rounded-md bg-accent/10 px-3 py-2 font-code text-xs text-accent transition-all hover:bg-accent/20 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Download size={12} />
              导出 JSON
            </button>

            {showExportMenu && events.length > 0 && (
              <div className="absolute bottom-full left-0 mb-2 w-full rounded-lg border border-base-600/50 bg-base-800 p-1 shadow-xl animate-fade-in">
                <button
                  onClick={handleCopyJSON}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 font-code text-xs text-gray-300 transition-colors hover:bg-base-700"
                >
                  <Copy size={12} />
                  复制到剪贴板
                </button>
                <button
                  onClick={handleDownloadJSON}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 font-code text-xs text-gray-300 transition-colors hover:bg-base-700"
                >
                  <Download size={12} />
                  下载 JSON 文件
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {toast && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 rounded-lg bg-accent/90 px-4 py-2 font-code text-xs text-base-900 shadow-lg animate-fade-in">
          {toast}
        </div>
      )}
    </div>
  )
}

function MousePointerIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-600">
      <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
      <path d="M13 13l6 6" />
    </svg>
  )
}
