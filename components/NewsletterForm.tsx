"use client";

import { useState, FormEvent } from 'react';
import { createBlazeBlogClient, ApiResponse, Newsletter } from '@/lib/blazeblog';

const NewsletterForm = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const client = createBlazeBlogClient();
      const response: ApiResponse<Newsletter> = await client.subscribeToNewsletter({ email });

      setMessage(response.message || 'Successfully subscribed!');
      setStatus('success');
      setEmail('');
    } catch (error: any) {
      setMessage(error.message || 'An unexpected error occurred.');
      setStatus('error');
    }
  };

  return (
    <div>
      <h6 className="footer-title">Newsletter</h6>
      <form className="form-control w-80" onSubmit={handleSubmit}>
        <label className="label">
          <span className="label-text">Enter your email address</span>
        </label>
        <div className="join">
          <input
            type="email"
            placeholder="username@site.com"
            className="input input-bordered join-item"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            className="btn btn-primary join-item"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
          </button>
        </div>
      </form>
      {message && (
        <p className={`mt-2 text-sm ${status === 'error' ? 'text-error' : 'text-success'}`}>
          {message}
        </p>
      )}
    </div>
  );
};

export default NewsletterForm;
