import { getSSRBlazeBlogClient } from "@/lib/blazeblog";
import { notFound } from "next/navigation";
import Link from "next/link";

async function getTagsData() {
  const client = await getSSRBlazeBlogClient();
  try {
    const [tagsResult, siteConfig] = await Promise.all([
        client.getTags(),
        client.getSiteConfig()
    ]);
    return {
      tags: tagsResult.tags,
      featureFlags: siteConfig.featureFlags,
    };
  } catch (error) {
    console.error("Failed to fetch tags page data:", error);
    return {
      tags: [],
      featureFlags: null,
    };
  }
}

export default async function TagsPage() {
  const { tags, featureFlags } = await getTagsData();

  if (!featureFlags?.enableTagsPage) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold">Tags</h1>
      </header>

      <div className="flex flex-wrap justify-center gap-4">
        {tags.map((tag) => (
          <Link key={tag.id} href={`/tag/${tag.slug}`} className="btn btn-lg">
            #{tag.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
