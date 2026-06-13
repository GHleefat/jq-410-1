import { useEffect, useState, useCallback } from 'react'
import { useTrackingStore } from '@/store/trackingStore'

export default function HighlightOverlay() {
  const highlightedEventId = useTrackingStore((s) => s.highlightedEventId)
  const events = useTrackingStore((s) => s.events)
  const highlightEvent = useTrackingStore((s) => s.highlightEvent)
  const [rect, setRect] = useState<DOMRect | null>(null)
  const [eventName, setEventName] = useState('')
  const [visible, setVisible] = useState(false)

  const findElement = useCallback(() => {
    if (!highlightedEventId) {
      setVisible(false)
      setRect(null)
      return
    }

    const event = events.find((e) => e.id === highlightedEventId)
    if (!event) {
      setVisible(false)
      setRect(null)
      return
    }

    try {
      const result = document.evaluate(
        event.target.xpath,
        document,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null
      )
      const element = result.singleNodeValue as HTMLElement | null
      if (element) {
        const domRect = element.getBoundingClientRect()
        setRect(domRect)
        setEventName(event.type.toUpperCase())
        setVisible(true)
        element.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    } catch {
      setVisible(false)
    }
  }, [highlightedEventId, events])

  useEffect(() => {
    findElement()
  }, [findElement])

  useEffect(() => {
    if (!visible) return

    const timer = setTimeout(() => {
      setVisible(false)
      highlightEvent(null)
    }, 3000)

    return () => clearTimeout(timer)
  }, [visible, highlightEvent])

  if (!visible || !rect) return null

  return (
    <>
      <div
        className="highlight-pulse pointer-events-none fixed rounded"
        style={{
          top: rect.top - 4,
          left: rect.left - 4,
          width: rect.width + 8,
          height: rect.height + 8,
        }}
      />
      <div
        className="highlight-label pointer-events-none fixed"
        style={{
          top: rect.top - 32,
          left: rect.left - 4,
        }}
      >
        {eventName}
      </div>
    </>
  )
}
