import { Post } from "@/lib/blazeblog";
import Link from "next/link";
import Image from "next/image";

const PostCard = ({ post }: { post: Post }) => {
  return (
    <div className="card bg-base-100 shadow-xl">
      {post.featuredImage && (
        <figure>
          <Link href={`/${post.slug}`}>
            <Image
              src={post.featuredImage}
              alt={post.title}
              width={400}
              height={225}
              className="w-full h-48 object-cover"
            />
          </Link>
        </figure>
      )}
      <div className="card-body">
        <div className="flex items-center gap-2 text-sm">
          {post.category && (
            <Link href={`/category/${post.category.slug}`} className="font-semibold text-primary">
              {post.category.name}
            </Link>
          )}
          <span className="text-base-content/60">{post.readingTime} min read</span>
        </div>
        <h2 className="card-title">
          <Link href={`/${post.slug}`} className="link link-hover">
            {post.title}
          </Link>
        </h2>
        <p>{post.excerpt}</p>
        <div className="card-actions justify-end mt-4">
           <div className="flex items-center gap-3">
              <div>
                <p className="font-semibold">{post.user.username}</p>
                <p className="text-sm text-base-content/60">
                  {new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
