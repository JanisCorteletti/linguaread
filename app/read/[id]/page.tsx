import { BOOKS } from "@/lib/books";
import Reader from "@/components/Reader";

export function generateStaticParams() {
  return BOOKS.map((b) => ({ id: b.id }));
}

export default async function ReadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Reader id={id} />;
}
