// src/pages/Detail/DetailInfo.tsx
import type { Shoe } from '@/data/shoes-data'
import { productFeatures, defaultFeatures } from '@/data/product-features'

function DetailInfo({ product }: { product: Shoe }) {
  const features = productFeatures[product.id] ?? defaultFeatures
  return (
    <div className="mx-auto w-fit space-y-2">
      <h5 className="font-bold">이 제품이 좋은 이유</h5>
      <ul className="list-disc pl-5">
        {features.map((f, i) => <li key={i}>{f}</li>)}
      </ul>
    </div>
  )
}

export default DetailInfo