"use client";

import { useState, FormEvent } from 'react';
import { createBlazeBlogClient, ApiResponse, Comment } from '@/lib/blazeblog';
import { useRouter } from 'next/navigation';

type CommentFormProps = {
    postId: number;
    autoApproveComments: boolean;
};

const CommentForm = ({ postId, autoApproveComments }: CommentFormProps) => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        authorName: '',
        authorEmail: '',
        authorWebsite: '',
        content: ''
    });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setMessage('');

        try {
            const client = createBlazeBlogClient();
            const response: ApiResponse<Comment> = await client.createCommentByPostId({
                postId,
                ...formData
            });

            setMessage(response.message || 'Comment submitted!');
            setStatus('success');
            setFormData({ authorName: '', authorEmail: '', authorWebsite: '', content: '' });

            // Refresh the page to show the new comment
            router.refresh();

        } catch (error: any) {
            setMessage(error.message || 'An unexpected error occurred.');
            setStatus('error');
        }
    };

    return (
        <div className="mb-8 p-4 border rounded-lg bg-base-200">
            <h4 className="font-bold mb-2">Leave a Reply</h4>
            <p className="text-sm text-base-content/60 mb-4">
                Your email address will not be published.
                {autoApproveComments ? " Your comment will appear immediately." : " Your comment is awaiting moderation."}
            </p>
            <form className="space-y-4" onSubmit={handleSubmit}>
                <textarea
                    name="content"
                    className="textarea textarea-bordered w-full"
                    placeholder="Your comment..."
                    rows={4}
                    value={formData.content}
                    onChange={handleChange}
                    required
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        name="authorName"
                        type="text"
                        placeholder="Your Name"
                        className="input input-bordered w-full"
                        value={formData.authorName}
                        onChange={handleChange}
                        required
                    />
                    <input
                        name="authorEmail"
                        type="email"
                        placeholder="Your Email"
                        className="input input-bordered w-full"
                        value={formData.authorEmail}
                        onChange={handleChange}
                        required
                    />
                </div>
                <input
                    name="authorWebsite"
                    type="text"
                    placeholder="Your Website (Optional)"
                    className="input input-bordered w-full"
                    value={formData.authorWebsite}
                    onChange={handleChange}
                />
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={status === 'loading'}
                >
                    {status === 'loading' ? 'Submitting...' : 'Post Comment'}
                </button>
            </form>
            {message && (
                <p className={`mt-2 text-sm ${status === 'error' ? 'text-error' : 'text-success'}`}>
                    {message}
                </p>
            )}
        </div>
    );
};

export default CommentForm;
