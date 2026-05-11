export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header>헤더입니다.</header>
      &nbsp;
      <main>{children}</main>
      &nbsp;
      <footer>풋터입니다.</footer>
    </div>
  );
}
