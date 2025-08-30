import { getSSRBlazeBlogClient, Post, Category, Tag, SiteConfig } from "@/lib/blazeblog";
import PostCard from "@/components/PostCard";
import Link from "next/link";

async function getHomePageData() {
  const client = await getSSRBlazeBlogClient();
  try {
    // Fetch all data concurrently
    const [postsResult, categoriesResult, tagsResult, siteConfig] = await Promise.all([
      client.getPosts({ limit: 10, page: 1 }),
      client.getCategories(),
      client.getTags(),
      client.getSiteConfig(),
    ]);
    return {
      posts: postsResult.posts,
      pagination: postsResult.pagination,
      categories: categoriesResult.categories,
      tags: tagsResult.tags,
      featureFlags: siteConfig.featureFlags,
    };
  } catch (error) {
    console.error("Failed to fetch home page data:", error);
    return {
      posts: [],
      pagination: null,
      categories: [],
      tags: [],
      featureFlags: null,
    };
  }
}

export default async function HomePage() {
  const { posts, categories, tags, featureFlags } = await getHomePageData();

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section can be added here if desired */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          {/* Pagination can be added here */}
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-8">
          {/* Categories */}
          {featureFlags?.enableCategoriesPage && categories.length > 0 && (
            <div>
              <h3 className="text-xl font-bold mb-4">Categories</h3>
              <ul className="space-y-2">
                {categories.slice(0, 10).map((category) => ( // Show top 10
                  <li key={category.id}>
                    <Link href={`/category/${category.slug}`} className="link link-hover">
                      {category.name} ({category.postCount})
                    </Link>
                  </li>
                ))}
              </ul>
              {categories.length > 10 && (
                 <Link href="/categories" className="link link-primary mt-2 inline-block">View all</Link>
              )}
            </div>
          )}

          {/* Tags */}
          {featureFlags?.enableTagsPage && tags.length > 0 && (
            <div>
              <h3 className="text-xl font-bold mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {tags.slice(0, 15).map((tag) => ( // Show top 15
                  <Link key={tag.id} href={`/tag/${tag.slug}`} className="btn btn-sm">
                    {tag.name}
                  </Link>
                ))}
              </div>
               {tags.length > 15 && (
                 <Link href="/tags" className="link link-primary mt-2 inline-block">View all</Link>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
