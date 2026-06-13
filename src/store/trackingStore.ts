import { create } from 'zustand'

export type EventType = 'click' | 'input' | 'scroll' | 'change' | 'focus' | 'blur' | 'submit'

export interface TrackedEvent {
  id: string
  type: EventType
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
}

interface TrackingStore {
  events: TrackedEvent[]
  filter: EventType | null
  highlightedEventId: string | null
  isTracking: boolean
  addEvent: (event: TrackedEvent) => void
  setFilter: (type: EventType | null) => void
  highlightEvent: (id: string | null) => void
  toggleTracking: () => void
  clearEvents: () => void
  exportJSON: () => string
}

export const useTrackingStore = create<TrackingStore>((set, get) => ({
  events: [],
  filter: null,
  highlightedEventId: null,
  isTracking: true,

  addEvent: (event) =>
    set((state) => ({ events: [...state.events, event] })),

  setFilter: (type) => set({ filter: type }),

  highlightEvent: (id) => set({ highlightedEventId: id }),

  toggleTracking: () => set((state) => ({ isTracking: !state.isTracking })),

  clearEvents: () => set({ events: [], highlightedEventId: null }),

  exportJSON: () => {
    const { events } = get()
    const exportData = events.map(({ id: _id, ...rest }) => ({
      ...rest,
      timestamp: new Date(rest.timestamp).toISOString(),
    }))
    return JSON.stringify(exportData, null, 2)
  },
}))

export const EVENT_TYPE_CONFIG: Record<EventType, { label: string; color: string; bgColor: string }> = {
  click: { label: 'Click', color: 'text-accent', bgColor: 'bg-accent/15' },
  input: { label: 'Input', color: 'text-sky', bgColor: 'bg-sky/15' },
  scroll: { label: 'Scroll', color: 'text-violet', bgColor: 'bg-violet/15' },
  change: { label: 'Change', color: 'text-amber', bgColor: 'bg-amber/15' },
  focus: { label: 'Focus', color: 'text-green-400', bgColor: 'bg-green-400/15' },
  blur: { label: 'Blur', color: 'text-rose', bgColor: 'bg-rose/15' },
  submit: { label: 'Submit', color: 'text-orange-400', bgColor: 'bg-orange-400/15' },
}
