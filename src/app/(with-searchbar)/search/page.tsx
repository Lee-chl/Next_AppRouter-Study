export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  return (
    <div>
      <h1>검색어: {q} 검색 페이지입니다.</h1>
    </div>
  );
}
