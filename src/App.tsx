import { Button } from "@/components/ui/button";
import { type Shoe, shoesData } from "@/data/shoes-data.ts";
import { Routes, Route, useNavigate } from "react-router-dom";
import Detail from "@/pages/Detail";
import NotFound from "@/pages/NotFound";
import About from "@/pages/About";
import Member from "@/pages/About/Member";
import Location from "@/pages/About/Location";
import Home from "@/components/Home";
import axios from "axios";
// import {User} from 'lucide-react'
import useUserStore from "@/store/useUserStore";
import Cart from "@/pages/Cart";
import { useInfiniteQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useEffect } from "react";

const urls = [
  "https://zzzmini.github.io/js/react_data_01.json",
  "https://zzzmini.github.io/js/react_data_02.json",
];

function App() {
  const navigate = useNavigate();
  // const userName = useUserStore((state)=> state.userName)
  const user = useUserStore((state) => state.user);
  const setUser = useUserStore((state) => state.setUser);
  const { data, fetchNextPage, hasNextPage, isFetching } = useInfiniteQuery({
    queryKey: ["shoes"],
    queryFn: async ({ pageParam }) => {
      // 0번 페이지는 기본 상품(shoesData), 1번부터 서버에서 가져온다
      if (pageParam === 0) return shoesData;
      const res = await axios.get<Shoe[]>(urls[pageParam - 1]);
      return res.data;
    },
    initialPageParam: 0,
    getNextPageParam: (_lastPage, allPages) => {
      // 지금까지 가져온 페이지 수가 다음 페이지 번호가 된다
      if (allPages.length <= urls.length) return allPages.length;
      return undefined; // undefined면 더 가져올 페이지가 없다 (hasNextPage = false)
    },
  });

  // 페이지별 배열 [[...], [...], [...]]을 하나의 배열로 합친다
  const products = data ? data.pages.flat() : [];

  async function loadMore() {
    if (!hasNextPage) {
      alert("데이터가 더 없습니다.");
      return;
    }
    fetchNextPage();
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      },
    );

    return () => listener.subscription.unsubscribe();
  }, [setUser]);

  async function handleLogin() {
    await supabase.auth.signInWithOAuth({ provider: "google" });
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/");
  }

  return (
    <div>
      <header className="sticky top-0 z-10 flex items-center gap-4 bg-black px-6 py-3 text-white">
        <span className="text-lg font-bold">ShoeShop</span>
        <nav className="flex gap-1">
          <Button variant="ghost" onClick={() => navigate("/")}>
            Home
          </Button>
          <Button variant="ghost" onClick={() => navigate("/about")}>
            About
          </Button>
          {user && (
            <Button variant="ghost" onClick={() => navigate('/cart')}>Cart</Button>
          )}
        </nav>
        <div className="ml-auto flex items-center gap-2 text-sm">
          {user ? (
            <>
              <img
                src={user.user_metadata.avatar_url}
                alt={user.user_metadata.full_name}
                className="h-8 w-8 rounded-full"
              />
              {user.user_metadata.full_name}님 접속 중...
              <Button variant="secondary" size="sm" onClick={handleLogout}>
                LogOut
              </Button>
            </>
          ) : (
            <Button variant="secondary" size="sm" onClick={handleLogin}>
              LogIn
            </Button>
          )}
        </div>
      </header>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              products={products}
              onLoadMore={loadMore}
              loading={isFetching}
            />
          }
        />
        <Route path="/detail/:id" element={<Detail products={products} />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />}>
          <Route path="member" element={<Member />} />
          <Route path="location" element={<Location />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

// async function test() {
//   const res = await axios.get<Shoe[]>('https://zzzmini.github.io/js/react_data_01.json')
//   console.log(res.data)   // 받아온 상품 배열
// }
// test()

export default App;
