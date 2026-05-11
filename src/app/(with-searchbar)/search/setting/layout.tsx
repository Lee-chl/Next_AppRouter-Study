export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div>설정 전용 레이아웃</div>
      &nbsp;
      {children}
    </div>
  );
}
