import Link from "next/link";
import style from "./layout.module.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className={style.container}>
          <header>
            <Link href="/">베리 마켓</Link>
          </header>
          &nbsp;
          <main>{children}</main>
          &nbsp;
          <footer>&copy; 2026 베리 마켓 All right reseved</footer>
        </div>
      </body>
    </html>
  );
}
