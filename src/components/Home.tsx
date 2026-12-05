// src/pages/Home.tsx
import Product from "@/components/Product";
import type { Shoe } from "@/data/shoes-data";
import bgImg from "@/images/bg.png";
import { Button } from "@/components/ui/button";
import { getRecent } from "@/utils/recent";
import { useNavigate } from "react-router-dom";

type HomeProps = {
  products: Shoe[];
  onLoadMore: () => void;
  loading: boolean;
};

function Home({ products, onLoadMore, loading }: HomeProps) {
  const navigate = useNavigate();

  // localStorage의 id로 products에서 상품을 찾는다
  const recentIds = getRecent();
  const recentShoes: Shoe[] = [];
  for (const id of recentIds) {
    const found = products.find((p) => p.id === id);
    if (found) recentShoes.push(found);
  }
  return (
    <>
      <div
        className="h-96 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImg})` }}
      />
      {recentShoes.length > 0 && (
        <div className="mx-auto max-w-5xl px-6 pt-6">
          <h5 className="mb-2 font-bold">최근 본 상품</h5>
          <div className="flex gap-3">
            {recentShoes.map((shoe) => (
              <button
                key={shoe.id}
                type="button"
                className="w-24 space-y-1 text-center text-sm"
                onClick={() => navigate(`/detail/${shoe.id}`)}
              >
                <img
                  src={`https://zzzmini.github.io/images/shoes${shoe.id + 1}.jpg`}
                  alt={shoe.title}
                  className="w-24 rounded border"
                />
                <span>{shoe.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="mx-auto grid max-w-5xl grid-cols-3 gap-6 p-6">
        {products.map((shoe) => (
          <Product key={shoe.id} shoe={shoe} />
        ))}
      </div>
      <div className="pb-10 text-center">
        <Button onClick={onLoadMore} disabled={loading}>
          {loading ? "불러오는 중..." : "더보기"}
        </Button>
      </div>
    </>
  );
}

export default Home;
