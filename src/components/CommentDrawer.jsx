import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import formatTimeAgo from '../utils/formatTimeAgo.js';

export default function CommentDrawer({ post, userComments = [], onClose, onAdd }) {
  const [text, setText] = useState('');
  const comments = [...(post.comments || []), ...(userComments || [])];

  const genId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  const handleSubmit = (e) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    onAdd({ id: genId(), text: t, ts: Date.now() });
    setText('');
  };

  return (
    <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div onClick={onClose} className="absolute inset-0 bg-black/50 backdrop-blur-[1px]" aria-hidden="true" />

      <motion.div
        role="dialog"
        aria-modal="true"
        className="absolute inset-x-0 bottom-0 max-h-[80vh] bg-white dark:bg-zinc-900 rounded-t-3xl border-t border-zinc-200 dark:border-zinc-800 shadow-2xl"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      >
        <div className="px-4 pt-3 pb-2 flex items-center justify-between">
          <div className="h-1.5 w-12 rounded-full bg-zinc-300 dark:bg-zinc-700 mx-auto absolute left-1/2 -translate-x-1/2 top-2" />
          <h2 className="text-sm font-semibold">Comments</h2>
          <button onClick={onClose} aria-label="Close" className="p-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <X size={18} />
          </button>
        </div>

        <div className="px-4 overflow-y-auto space-y-3 pb-24 max-h-[55vh]">
          {comments.length === 0 ? (
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Be the first to comment.</p>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="flex items-start gap-3">
                <img src={post.user.avatar} alt="avatar" className="h-8 w-8 rounded-full" />
                <div>
                  <div className="text-sm"><span className="font-semibold mr-2">{post.user.name}</span>{c.text}</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{formatTimeAgo(c.ts)}</div>
                </div>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSubmit} className="absolute bottom-0 inset-x-0 p-3 bg-white/90 dark:bg-zinc-900/90 backdrop-blur border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment…"
            className="flex-1 text-sm rounded-2xl px-3 py-2 bg-zinc-100 dark:bg-zinc-800 outline-none focus:ring-2 ring-zinc-300 dark:ring-zinc-700"
          />
          <motion.button whileTap={{ scale: 0.96 }} type="submit" className="text-sm font-medium rounded-2xl px-3 py-2 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 disabled:opacity-50" disabled={!text.trim()}>
            Post
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
}
