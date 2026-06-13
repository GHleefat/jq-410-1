import DemoArea from '@/components/DemoArea'
import EventPanel from '@/components/EventPanel'
import HighlightOverlay from '@/components/HighlightOverlay'
import { useEventTracker } from '@/hooks/useEventTracker'

export default function Home() {
  useEventTracker()

  return (
    <div className="flex h-screen overflow-hidden bg-base-900">
      <div className="flex-1 min-w-0">
        <DemoArea />
      </div>
      <div className="w-[420px] shrink-0">
        <EventPanel />
      </div>
      <HighlightOverlay />
    </div>
  )
}
