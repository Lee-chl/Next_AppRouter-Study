import Link from "next/link";
import style from "./sale-item.module.css";
import type saleType from "@/types";
import Image from "next/image";
import { ENV } from "@/env";

interface SaleItemType {
  sale: saleType;
}

export default function SaleItem({ sale }: SaleItemType) {
  const { id, photo, productName, description, price } = sale;
  const imageSrc = `${ENV.IMAGE_URL}/${photo}`;
  return (
    <Link href={`/sale/${id}`} className={style.container}>
      <Image
        src={imageSrc}
        width={100}
        height={100}
        alt={`${productName}의 Image입니다.`}
        className={style.image}
      />
      <div>
        <div className={style.title}>{productName}</div>
        <div className={style.description}>{description}</div>
        <div className={style.price}>{price}원</div>
      </div>
    </Link>
  );
}
