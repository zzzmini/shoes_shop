import { Star } from "lucide-react";
type StartRatingProps = {
    value: number
    onChange?: (n:number) => void
}
function StarRating({value, onChange}:StartRatingProps){
    return(
        <div className="flex gap-1">
            {[1,2,3,4,5].map(n => {
                return(
                    <button key={n} type="button" aria-label="{`${n}점`}"
                    onClick={()=>{onChange?.(n)}}>
                        <Star className={`h-5 w-5 ${n <= value ? 'fill-yellow-400': 'text-gray-300'}`}
                        />
                    </button>
                )
            })}
        </div>
    )
}

export default StarRating