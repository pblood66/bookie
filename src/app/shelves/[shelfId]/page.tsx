export default async function ShelfPage({ params }: { params: Promise<{ shelfId: string }> }) {
  const { shelfId } = await params;

  return (
    <div className="ml-64">
      This is {shelfId}
    </div>
  );
}