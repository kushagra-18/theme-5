import { getSSRBlazeBlogClient } from "@/lib/blazeblog";
import { notFound } from "next/navigation";
import Link from "next/link";

async function getCategoriesData() {
  const client = await getSSRBlazeBlogClient();
  try {
    const [categoriesResult, siteConfig] = await Promise.all([
        client.getCategories(),
        client.getSiteConfig()
    ]);
    return {
      categories: categoriesResult.categories,
      featureFlags: siteConfig.featureFlags,
    };
  } catch (error) {
    console.error("Failed to fetch categories page data:", error);
    return {
      categories: [],
      featureFlags: null,
    };
  }
}

export default async function CategoriesPage() {
  const { categories, featureFlags } = await getCategoriesData();

  if (!featureFlags?.enableCategoriesPage) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold">Categories</h1>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link key={category.id} href={`/category/${category.slug}`} className="card bg-base-200 hover:bg-base-300 text-center">
            <div className="card-body">
              <h2 className="card-title justify-center">{category.name}</h2>
              <p>{category.postCount} posts</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
