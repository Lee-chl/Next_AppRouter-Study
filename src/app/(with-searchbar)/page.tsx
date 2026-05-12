import SaleItem from "../components/sale-item";
// import sales from "@/mock/sale.json";
import type saleType from "@/types";
import { ENV } from "@/env";
import style from "./page.module.css";

export default async function Home() {
  const response = await fetch(`${ENV.API_URL}/sales/recent`, {
    next: { revalidate: 10 },
  });
  const data = await response.json();
  const sales: saleType[] = data.documents;

  return (
    <div className={style.container}>
      <h3>최신 등록 상품</h3>
      {sales.map((sale) => (
        <SaleItem key={sale.id} sale={sale} />
      ))}
    </div>
  );
}
