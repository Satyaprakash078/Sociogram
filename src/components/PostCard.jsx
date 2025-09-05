import React, { useMemo } from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PostCard({ post, liked, likeCount, onLike, onOpenComments, userComments = [] }) {
  const allComments = useMemo(
    () => [...(post.comments || []), ...(userComments || [])],
    [post.comments, userComments]
  );

  return (
    <article className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
      {/* User info */}
      <div className="flex items-center gap-3 px-4 py-3">
        <img
          src={post.user.avatar}
          alt={post.user.name}
          className="h-9 w-9 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="text-sm font-semibold leading-tight">{post.user.name}</div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            {allComments.length} comment{allComments.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* Post image */}
      <div className="relative">
        <img
          src={post.image}
          alt={post.caption}
          className="w-full h-auto max-h-[70vh] object-cover select-none"
          loading="lazy"
        />
      </div>

      {/* Actions */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-4">
          {/* Like Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onLike}
            aria-pressed={liked}
            aria-label={liked ? "Unlike" : "Like"}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm hover:shadow-sm transition
              ${liked ? 'border-red-400 text-red-500 dark:border-red-400' : 'border-zinc-300 dark:border-zinc-700'}`}
          >
            <Heart
              size={18}
              className={liked ? "fill-red-500 text-red-500" : ""}
            />
            <span>{likeCount}</span>
          </motion.button>

          {/* Comment Button */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={onOpenComments}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 text-sm hover:shadow-sm transition"
            aria-label="Open comments"
          >
            <MessageCircle size={18} />
            <span>Comment</span>
          </motion.button>
        </div>

        {/* Caption */}
        <p className="mt-3 text-sm leading-relaxed">
          <span className="font-semibold mr-2">{post.user.name}</span>
          {post.caption}
        </p>
      </div>
    </article>
  );
}
