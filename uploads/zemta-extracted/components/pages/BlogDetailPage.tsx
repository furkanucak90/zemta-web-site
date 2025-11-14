
import React, { useState } from 'react';
import type { BlogPost, Comment } from '../../types';

interface BlogDetailPageProps {
  post: BlogPost;
  onBack: () => void;
}

const CommentSection: React.FC<{ initialComments: Comment[] }> = ({ initialComments }) => {
    const [comments, setComments] = useState(initialComments);
    const [newComment, setNewComment] = useState("");

    const handleCommentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newComment.trim()) {
            const comment: Comment = {
                id: Date.now(),
                author: 'Ziyaretçi',
                text: newComment,
                timestamp: 'Şimdi'
            };
            setComments([comment, ...comments]);
            setNewComment("");
        }
    };

    const renderComment = (comment: Comment) => (
        <div key={comment.id} className="py-4 border-b border-slate-700">
            <div className="flex justify-between items-center mb-1">
                <p className="font-bold text-emerald-400">{comment.author}</p>
                <p className="text-xs text-stone-500">{comment.timestamp}</p>
            </div>
            <p className="text-stone-300">{comment.text}</p>
            {comment.replies && (
                <div className="ml-6 mt-4 pl-4 border-l-2 border-slate-600 space-y-4">
                    {comment.replies.map(renderComment)}
                </div>
            )}
        </div>
    );
    
    return (
        <div className="mt-16">
            <h3 className="text-2xl font-bold text-white mb-6">{comments.length} Yorum</h3>
            <form onSubmit={handleCommentSubmit} className="mb-8">
                <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md text-stone-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    rows={4}
                    placeholder="Yorumunuzu buraya yazın..."
                ></textarea>
                <button type="submit" className="mt-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-6 rounded-md transition duration-300">
                    Yorum Yap
                </button>
            </form>
            <div className="space-y-4">
                {comments.map(renderComment)}
            </div>
        </div>
    );
};

const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ post, onBack }) => {
  return (
    <div className="animate-fadeIn">
      <div className="relative h-[50vh] flex items-end text-white bg-black">
        <img
          src={post.imageUrl}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 p-8 container mx-auto">
          <p className="text-emerald-400 mb-2">{post.category}</p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{post.title}</h1>
          <p className="mt-4 text-stone-400">{post.author} / {post.date}</p>
        </div>
      </div>
      
      <div className="bg-slate-900 py-16">
        <div className="container mx-auto px-4">
            <button
                onClick={onBack}
                className="mb-8 flex items-center text-emerald-400 hover:text-emerald-300 transition-colors"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Tüm Yazılara Geri Dön
            </button>

            <div className="max-w-3xl mx-auto prose prose-invert prose-lg prose-headings:text-white prose-p:text-stone-300 prose-strong:text-emerald-400">
                <p>{post.content}</p>
            </div>
            
            <div className="max-w-3xl mx-auto">
                <CommentSection initialComments={post.comments} />
            </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetailPage;
