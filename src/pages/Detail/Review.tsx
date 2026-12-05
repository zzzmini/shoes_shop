import type { Shoe } from "@/data/shoes-data"
import type { Review as ReviewType} from "@/data/review"
import StarRating from "@/components/StarRating"
import {Input} from '@/components/ui/input'
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

type ReviewProps = {
  product: Shoe
  reviews: ReviewType[]
  onAddReview: (review: ReviewType) => void
}

function Review({product, reviews, onAddReview}:ReviewProps){
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [point, setPoint] = useState(5)

  function submit() {
    if (!title.trim() || !content.trim()) {
      alert('제목과 내용을 입력하세요.')
      return
    }
    onAddReview({
      id: Date.now(),
      productId: product.id,
      title,
      review: content,
      point,
    })
    setTitle('')
    setContent('')
    setPoint(5)
  }
  return(
    <div className="space-y-4">
      <div className="space-y-2 rounded border p-3">
        <StarRating value={point} onChange={setPoint} />
        <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="리뷰 제목" />
        <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="리뷰 내용" />
        <Button onClick={submit}>등록</Button>
      </div>
      {reviews.map((r) => (
        <div key={r.id} className="space-y-1 border-b pb-3">
          <div className="flex items-center gap-2">
            <StarRating value={r.point} />
            <span className="text-sm text-gray-500">({r.point}/5)</span>
          </div>
          <h6 className="font-bold">{r.title}</h6>
          <p>{r.review}</p>
        </div>
      ))}
    </div>
  )
}
export default Review