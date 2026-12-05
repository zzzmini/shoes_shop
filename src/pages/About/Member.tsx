// src/pages/About/Member.tsx
import { User } from 'lucide-react'

const members = [
  { name: 'Kim', role: 'CEO' },
  { name: 'Lee', role: 'Designer' },
  { name: 'Park', role: 'Developer' },
]

function Member() {
  return (
    <div className="mt-6 grid grid-cols-3 gap-4">
      {members.map((member) => (
        <div key={member.name} className="rounded border p-4">
          <User className="mx-auto size-10 text-gray-400" />
          <p className="mt-2 font-bold">{member.name}</p>
          <p className="text-sm text-gray-500">{member.role}</p>
        </div>
      ))}
    </div>
  )
}

export default Member