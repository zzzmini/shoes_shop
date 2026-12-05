// src/components/Product.tsx
import { useNavigate } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import type { Shoe } from '@/data/shoes-data'

type ProductProps = {
  shoe: Shoe
}

function Product({ shoe }: ProductProps) {
  const navigate = useNavigate()
  const image = `https://zzzmini.github.io/images/shoes${shoe.id + 1}.jpg`

  return (
    <Card>
      <CardContent className="text-center">
        <img
          src={image}
          alt={shoe.title}
          className="mx-auto w-4/5 cursor-pointer"
          onClick={() => navigate(`/detail/${shoe.id}`)}
        />
        <h4 className="mt-2 font-bold">{shoe.title}</h4>
        <p>{shoe.content}</p>
      </CardContent>
    </Card>
  )
}

export default Product