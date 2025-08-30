import { getSSRBlazeBlogClient, Comment } from "@/lib/blazeblog";
import CommentForm from "./CommentForm";

type CommentsProps = {
  postSlug: string;
  postId: number;
  enableComments: boolean;
  enableCommentsReply: boolean;
  autoApproveComments: boolean;
};

// This is a server component to fetch initial comments
const Comments = async ({ postSlug, postId, enableComments, enableCommentsReply, autoApproveComments }: CommentsProps) => {
  if (!enableComments) {
    return null;
  }

  const client = await getSSRBlazeBlogClient();
  const { comments, meta } = await client.getComments(postSlug);

  return (
    <div className="mt-16 max-w-3xl mx-auto">
      <h3 className="text-2xl font-bold mb-8">Comments ({meta.total})</h3>

      <CommentForm postId={postId} autoApproveComments={autoApproveComments} />

      {/* Display Comments */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="p-4 border rounded-lg bg-base-100">
            <div className="flex items-center mb-2">
              <div className="font-bold">{comment.authorName}</div>
              <time className="text-xs opacity-50 ml-2">{new Date(comment.createdAt).toLocaleDateString()}</time>
            </div>
            <p className="text-base-content/90 whitespace-pre-wrap">{comment.content}</p>
            <div className="flex items-center justify-between mt-2">
              {comment.authorWebsite && <a href={comment.authorWebsite} target="_blank" rel="noopener noreferrer" className="text-xs link link-hover opacity-70">Website</a>}
              {enableCommentsReply && (
                <button className="btn btn-xs btn-ghost">Reply</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comments;
