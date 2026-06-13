import { useCallback, useRef, useEffect } from 'react'
import { useTrackingStore, type EventType, type TrackedEvent } from '@/store/trackingStore'

function getXPath(element: HTMLElement): string {
  if (element.id) return `//*[@id="${element.id}"]`
  if (element === document.body) return '/html/body'

  const parts: string[] = []
  let current: HTMLElement | null = element

  while (current && current !== document.body) {
    let index = 0
    let sibling: HTMLElement | null = current.previousElementSibling as HTMLElement | null
    while (sibling) {
      if (sibling.tagName === current.tagName) index++
      sibling = sibling.previousElementSibling as HTMLElement | null
    }
    const tagName = current.tagName.toLowerCase()
    const part = index > 0 ? `${tagName}[${index + 1}]` : tagName
    parts.unshift(part)
    current = current.parentElement
  }

  return '/html/body/' + parts.join('/')
}

function getDataAttributes(element: HTMLElement): Record<string, string> {
  const attrs: Record<string, string> = {}
  for (let i = 0; i < element.attributes.length; i++) {
    const attr = element.attributes[i]
    if (attr.name.startsWith('data-')) {
      attrs[attr.name] = attr.value
    }
  }
  return attrs
}

function extractParams(event: Event, type: EventType): Record<string, unknown> {
  const target = event.target as HTMLElement
  const params: Record<string, unknown> = {}

  switch (type) {
    case 'click':
      params.clientX = (event as MouseEvent).clientX
      params.clientY = (event as MouseEvent).clientY
      params.button = (event as MouseEvent).button
      break
    case 'input':
      params.value = (target as HTMLInputElement).value
      params.inputType = (event as InputEvent).inputType
      break
    case 'scroll':
      params.scrollTop = (event.target as HTMLElement).scrollTop
      params.scrollLeft = (event.target as HTMLElement).scrollLeft
      break
    case 'change':
      params.value = (target as HTMLInputElement).value
      params.checked = (target as HTMLInputElement).checked
      break
    case 'focus':
    case 'blur':
      break
    case 'submit':
      params.formData = Object.fromEntries(new FormData(target as HTMLFormElement))
      break
  }

  return params
}

function isInsidePanel(element: HTMLElement): boolean {
  return !!element.closest('[data-tracking-panel]')
}

export function useEventTracker() {
  const addEvent = useTrackingStore((s) => s.addEvent)
  const isTracking = useTrackingStore((s) => s.isTracking)
  const idCounter = useRef(0)

  const handleEvent = useCallback(
    (type: EventType) => (e: Event) => {
      if (!isTracking) return

      const target = e.target as HTMLElement
      if (!target || isInsidePanel(target)) return

      const event: TrackedEvent = {
        id: `evt_${Date.now()}_${++idCounter.current}`,
        type,
        timestamp: Date.now(),
        target: {
          tagName: target.tagName.toLowerCase(),
          id: target.id || '',
          className: target.className?.toString().split(' ').filter(Boolean).join('.') || '',
          xpath: getXPath(target),
          dataAttributes: getDataAttributes(target),
          textContent: (target.textContent || '').slice(0, 80).trim(),
        },
        params: extractParams(e, type),
      }

      addEvent(event)
    },
    [addEvent, isTracking]
  )

  useEffect(() => {
    if (!isTracking) return

    const handler = handleEvent
    const listeners: [string, (e: Event) => void, boolean?][] = [
      ['click', handler('click')],
      ['input', handler('input')],
      ['scroll', handler('scroll'), true],
      ['change', handler('change')],
      ['focus', handler('focus'), true],
      ['blur', handler('blur'), true],
      ['submit', handler('submit')],
    ]

    listeners.forEach(([event, fn, capture]) => {
      document.addEventListener(event, fn, capture ? { capture: true } : undefined)
    })

    return () => {
      listeners.forEach(([event, fn, capture]) => {
        document.removeEventListener(event, fn, capture ? { capture: true } : undefined)
      })
    }
  }, [handleEvent, isTracking])
}
