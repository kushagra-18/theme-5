import { getSSRBlazeBlogClient } from "@/lib/blazeblog";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import Link from "next/link";

type Props = {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

async function getCategoryPosts(slug: string, page: number) {
  const client = await getSSRBlazeBlogClient();
  try {
    const result = await client.getPosts({ category: slug, page });
    if (!result || !result.category) {
      notFound();
    }
    return result;
  } catch (error) {
    console.error(`Failed to fetch posts for category "${slug}":`, error);
    notFound();
  }
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const page = typeof searchParams.page === 'string' ? parseInt(searchParams.page, 10) : 1;
  const { posts, pagination, category } = await getCategoryPosts(params.slug, page);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold">{category?.name}</h1>
        {category?.description && <p className="mt-2 text-lg text-base-content/70">{category.description}</p>}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-8">
        <div className="btn-group">
          {pagination.prevPage && (
            <Link href={`/category/${params.slug}?page=${pagination.prevPage}`} className="btn">
              «
            </Link>
          )}
          <button className="btn">Page {pagination.page}</button>
          {pagination.nextPage && (
            <Link href={`/category/${params.slug}?page=${pagination.nextPage}`} className="btn">
              »
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
