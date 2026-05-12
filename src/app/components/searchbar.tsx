"use client";
import { ChangeEvent, KeyboardEvent, useEffect, useState } from "react";
import style from "./searchbar.module.css";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const q = searchParams.get("q");
  const [search, Setsearch] = useState<string>(q || "");

  useEffect(() => {
    if (pathname === "/") Setsearch("");
  }, [pathname]);

  const onChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    Setsearch(e.target.value);
  };

  const onSubmit = () => {
    if (!search || q === search) return;
    router.push(`/search?q=${search}`);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSubmit();
    }
  };

  return (
    <div className={style.searchbar_container}>
      <input
        type="text"
        placeholder="검색어를 입력하세요"
        onChange={onChangeInput}
        onKeyDown={onKeyDown}
        value={search}
      />
      <button onClick={onSubmit}>검색</button>
    </div>
  );
}
