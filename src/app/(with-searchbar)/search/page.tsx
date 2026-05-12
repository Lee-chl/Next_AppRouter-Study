import SaleItem from "@/app/components/sale-item";
//import sales from "@/mock/sale.json";
import saleType from "@/types";
import { ENV } from "@/env";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  let url = `${ENV.API_URL}/sales`;
  if (q) {
    url += `?q=${q}`;
  }
  // 서버 컴포넌트여서 바로 Fetch 사용한 것 
  const response = await fetch(url);
  const data = await response.json();
  const sales: saleType[] = data.documents;

  return (
    <div>
      {sales.map((sale) => (
        <SaleItem key={sale.id} sale={sale} />
      ))}
    </div>
  );
}
