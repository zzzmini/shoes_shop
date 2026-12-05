// src/pages/Detail/index.tsx
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import type { Shoe } from "@/data/shoes-data";
import DetailInfo from "./DetailInfo";
import SizeGuide from "./SizeGuide";
import Shipping from "./Shipping";
import Review from "./Review";
import axios from "axios";
import type { Review as ReviewType } from "@/data/review";
import { useState, useEffect } from "react";
import useCartStore from "@/store/useCartStore";
import { addRecent } from "@/utils/recent";

type DetailProps = {
  products: Shoe[];
};

function Detail({ products }: DetailProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);
  const inCart = useCartStore((state) =>
    state.cartData.some((item) => item.id === Number(id)),
  );

  const [reviews, setReviews] = useState<ReviewType[]>([]);

  const shoe = products.find((item) => item.id === Number(id));

  useEffect(()=>{
    addRecent(Number(id))
  }, [id])

  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await axios.get<ReviewType[]>(
          "https://zzzmini.github.io/js/shoesReview.json",
        );
        const filtered = res.data.filter((r) => r.productId === Number(id));
        setReviews(filtered);
      } catch (e) {
        console.error("리뷰 가져오기 실패", e);
      }
    }
    fetchReviews();
  }, [id]);
  function addReview(newReview: ReviewType) {
    setReviews((prev) => [newReview, ...prev]);
  }
  if (!shoe) {
    return (
      <div className="space-y-4 p-6 text-center">
        <p>찾는 상품이 없습니다.</p>
        <Button variant="outline" onClick={() => navigate(-1)}>
          뒤로 가기
        </Button>
      </div>
    );
  }

  const avgPoint =
    reviews.length > 0
      ? Math.round(
          reviews.reduce((sum, r) => sum + r.point, 0) / reviews.length,
        )
      : 0;

  const image = `https://zzzmini.github.io/images/shoes${shoe.id + 1}.jpg`;

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="grid grid-cols-2 items-center gap-8">
        <img src={image} alt={shoe.title} className="w-full" />
        <div className="space-y-2">
          <h4 className="text-xl font-bold">{shoe.title}</h4>
          <p>{shoe.content}</p>
          <p>{shoe.price.toLocaleString()}원</p>
          {inCart ? (
            <Button variant="outline" onClick={() => navigate("/cart")}>
              <ShoppingCart className="h-4 w-4" /> 장바구니로 이동
            </Button>
          ) : (
            <Button variant="destructive" onClick={() => addItem(shoe)}>
              <ShoppingCart className="h-4 w-4" /> 주문하기
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="info" className="mx-auto mt-10 max-w-2xl">
        <TabsList className="mx-auto">
          <TabsTrigger value="info">상세정보</TabsTrigger>
          <TabsTrigger value="size">사이즈 가이드</TabsTrigger>
          <TabsTrigger value="shipping">배송/교환</TabsTrigger>
          <TabsTrigger value="review">
            리뷰({reviews.length}) {"★".repeat(avgPoint)}
            {"☆".repeat(5 - avgPoint)}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="info">
          <DetailInfo product={shoe} />
        </TabsContent>
        <TabsContent value="size">
          <SizeGuide />
        </TabsContent>
        <TabsContent value="shipping">
          <Shipping />
        </TabsContent>
        <TabsContent value="review">
          <Review product={shoe} reviews={reviews} onAddReview={addReview} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default Detail;
