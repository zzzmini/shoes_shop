// src/pages/About/Location.tsx
import { MapPin, Clock, Phone } from 'lucide-react'

function Location() {
  return (
    <div className="mx-auto mt-6 max-w-sm space-y-2 rounded border p-4 text-left">
      <p className="flex items-center gap-2">
        <MapPin className="size-4" /> 경기도 수원시 팔달구 중부대로 100
      </p>
      <p className="flex items-center gap-2">
        <Clock className="size-4" /> 매일 09:00 ~ 20:00
      </p>
      <p className="flex items-center gap-2">
        <Phone className="size-4" /> 031-239-5855
      </p>
    </div>
  )
}

export default Location