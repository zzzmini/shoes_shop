// src/pages/About/index.tsx
import { Outlet, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'

function About() {
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-3xl space-y-3 p-6 text-center">
      <h1 className="text-2xl font-bold">About ShoeShop</h1>
      <p>Welcome to ShoeShop, your destination for high-quality sneakers.</p>
      <div className="flex justify-center gap-2">
        <Button variant="outline" onClick={() => navigate('/about/member')}>Member</Button>
        <Button variant="outline" onClick={() => navigate('/about/location')}>Location</Button>
      </div>
      <Outlet />
    </div>
  )
}

export default About