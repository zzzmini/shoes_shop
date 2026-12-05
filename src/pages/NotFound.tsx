// src/pages/NotFound.tsx
import { useNavigate } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'

function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center gap-4 p-20 text-center">
      <SearchX className="size-16 text-gray-400" />
      <h2 className="text-2xl font-bold">404</h2>
      <p>페이지를 찾을 수 없습니다.</p>
      <Button onClick={() => navigate('/')}>홈으로</Button>
    </div>
  )
}

export default NotFound