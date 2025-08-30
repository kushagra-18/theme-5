import { getSSRBlazeBlogClient, Post, SiteConfig } from "@/lib/blazeblog";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import Comments from "@/components/Comments";

type Props = {
  params: { slug: string };
};

async function getPageData(slug: string) {
  const client = await getSSRBlazeBlogClient();
  try {
    // Fetch post and site config concurrently
    const [postResult, siteConfig] = await Promise.all([
      client.getPost(slug),
      client.getSiteConfig()
    ]);

    if (!postResult) {
      notFound();
    }
    return { postResult, siteConfig };
  } catch (error) {
    console.error(`Failed to fetch page data for slug "${slug}":`, error);
    notFound();
  }
}

export default async function PostPage({ params }: Props) {
  const { postResult, siteConfig } = await getPageData(params.slug);
  const { data: post, seo } = postResult;

  const featureFlags = siteConfig.featureFlags;

  return (
    <article className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-4">{post.title}</h1>
          <div className="flex items-center gap-4 text-base-content/70">
            <span>By {post.user.username}</span>
            <span>&bull;</span>
            <span>{new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <span>&bull;</span>
            <span>{post.readingTime} min read</span>
          </div>
          {post.category && (
             <div className="mt-4">
                <Link href={`/category/${post.category.slug}`} className="btn btn-sm btn-outline">
                  {post.category.name}
                </Link>
             </div>
          )}
        </header>

        {post.featuredImage && (
          <figure className="mb-8">
            <Image
              src={post.featuredImage}
              alt={post.title}
              width={800}
              height={450}
              className="w-full h-auto rounded-lg"
            />
          </figure>
        )}

        <div
          className="prose lg:prose-xl max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content || "" }}
        />

        {post.tags && post.tags.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <Link key={tag.id} href={`/tag/${tag.slug}`} className="btn btn-sm">
                #{tag.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Related Posts */}
      {post.relatedPosts && post.relatedPosts.length > 0 && (
        <aside className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">Related Posts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {post.relatedPosts.map(related => (
              <PostCard key={related.relatedPost.id} post={related.relatedPost} />
            ))}
          </div>
        </aside>
      )}

      <Comments
        postSlug={post.slug}
        postId={post.id}
        enableComments={featureFlags.enableComments}
        enableCommentsReply={featureFlags.enableCommentsReply}
        autoApproveComments={featureFlags.autoApproveComments}
      />

    </article>
  );
}
