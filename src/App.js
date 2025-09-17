import React, { useEffect, useMemo, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

import useLocalStorage from './hooks/useLocalStorage.js';
import MOCK_POSTS from './data/mockPosts.js';
import PostCard from './components/PostCard.jsx';
import CommentDrawer from './components/CommentDrawer.jsx';

export default function App() {
  // Theme
  const getSystemDark = () => (typeof window !== 'undefined' && window.matchMedia && 
                                 window.matchMedia('(prefers-color-scheme: dark)').matches);
  const [theme, setTheme] = useLocalStorage('socio:theme', getSystemDark() ? 'dark' : 'light');
  
  
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  // likes and comments persisted
  const [likeMap, setLikeMap] = useLocalStorage('socio:likes', {}); // { postId: true }
  const [commentMap, setCommentMap] = useLocalStorage('socio:comments', {}); // { postId: [comments...] }

  const [activePostId, setActivePostId] = useState(null);

  const posts = useMemo(() => MOCK_POSTS, []);

  const toggleLike = (postId) => {
    setLikeMap(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const addComment = (postId, commentObj) => {
    setCommentMap(prev => ({
      ...prev,
      [postId]: [...(prev[postId] || []), commentObj]
    }));
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/90 dark:bg-zinc-900/80 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">Sociogram</h1>
          <button
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="inline-flex items-center gap-2 rounded-2xl border border-zinc-300 dark:border-zinc-700 px-3 py-1 text-sm hover:shadow-sm active:scale-[.98] transition"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'} mode</span>
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-2 sm:px-4 pb-24">
        <ul className="space-y-4 sm:space-y-6 pt-4">
          {posts.map(post => (
            <li key={post.id}>
              <PostCard
                post={post}
                liked={!!likeMap[post.id]}
                likeCount={post.likes + (likeMap[post.id] ? 1 : 0)}
                onLike={() => toggleLike(post.id)}
                onOpenComments={() => setActivePostId(post.id)}
                userComments={commentMap[post.id] || []}
              />
            </li>
          ))}
        </ul>
      </main>

      <AnimatePresence>
        {activePostId && (
          <CommentDrawer
            key={activePostId}
            post={posts.find(p => p.id === activePostId)}
            userComments={commentMap[activePostId] || []}
            onClose={() => setActivePostId(null)}
            onAdd={(commentObj) => addComment(activePostId, commentObj)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
