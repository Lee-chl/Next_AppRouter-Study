import style from "./page.module.css";
import sales from "@/mock/sale.json";
import Image from "next/image";
import { ENV } from "@/env";
import saleType from "@/types";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  let sale: saleType[];

  try {
    const { id } = await params;
    const response = await fetch(`${ENV.API_URL}/sales/${id}`);
    if (!response.ok) throw new Error(response.statusText);
    const data = await response.json();
    sale = data.documents;
  } catch (error) {
    console.error(error);
    return <div>오류 발생 다시 시도하세요</div>;
  }
  const { productName, price, description, photo } = sale[0];
  const imageSrc = `${ENV.IMAGE_URL}/${photo}`;

  return (
    <div className={style.container}>
      <div
        className={style.cover_img_container}
        style={{ backgroundImage: `url('${imageSrc}')` }}
      >
        <Image
          src={imageSrc}
          width={200}
          height={200}
          alt={`${productName}의 사진입니다.`}
          className={style.cover_img}
        />
      </div>
      <div className={style.title}>{productName}</div>
      <div className={style.price}>{price.toLocaleString()}원</div>
      <div className={style.description}>{description}</div>
    </div>
  );
}
