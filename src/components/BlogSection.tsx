import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, MessageSquare, Bookmark, BookOpen, Clock, X, ArrowRight, User } from 'lucide-react';
import { BlogPost, BlogCategory } from '../types';

interface BlogSectionProps {
  blogs: BlogPost[];
  onLikePost: (id: string) => void;
  onAddComment: (id: string, content: string) => void;
  savedBlogIds: string[];
  onToggleBookmark: (id: string) => void;
}

export default function BlogSection({ blogs, onLikePost, onAddComment, savedBlogIds, onToggleBookmark }: BlogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [commentInput, setCommentInput] = useState('');

  const categories: { id: BlogCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Articles' },
    { id: 'trends', label: 'Fashion Trends' },
    { id: 'branding', label: 'Branding & Design' },
    { id: 'styling', label: 'Styling Guides' },
    { id: 'color', label: 'Color Psychology' },
    { id: 'tips', label: 'Fashion Tips' }
  ];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory = selectedCategory === 'all' || blog.category === selectedCategory;
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim() || !selectedPost) return;

    onAddComment(selectedPost.id, commentInput.trim());
    
    // Update local modal state to instantly show the new comment
    const updatedComments = [
      ...selectedPost.comments,
      {
        id: Math.random().toString(),
        userName: 'You (Fashion Enthusiast)',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100',
        content: commentInput.trim(),
        date: 'Just now'
      }
    ];

    setSelectedPost({
      ...selectedPost,
      comments: updatedComments
    });

    setCommentInput('');
  };

  return (
    <section id="blog-section" className="bg-brand-bg py-20 border-b border-brand-dark/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-muted block mb-2">03 / StyleLova Insights</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark">Fashion Education &amp; Design Tips</h2>
          <div className="w-16 h-[1.5px] bg-brand-dark/25 mx-auto mt-4" />
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-12 pb-8 border-b border-brand-dark/10">
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                id={`blog-cat-${cat.id}`}
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 text-[9px] font-mono font-bold tracking-widest uppercase transition-all duration-300 rounded-none cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-brand-dark text-white'
                    : 'bg-white text-brand-muted border border-brand-dark/10 hover:bg-brand-light hover:text-brand-dark'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <input
              id="blog-search-input"
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-brand-dark/15 rounded-none pl-10 pr-4 py-2.5 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
            />
            <Search className="w-4 h-4 text-brand-muted absolute left-3.5 top-3" />
          </div>
        </div>

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((blog) => {
            const isBookmarked = savedBlogIds.includes(blog.id);
            return (
              <motion.article
                id={`blog-card-${blog.id}`}
                key={blog.id}
                layout
                className="bg-white border border-brand-dark/10 rounded-none overflow-hidden hover:border-brand-dark/30 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Image and Meta info overlay */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-light">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-102"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-brand-dark/95 text-white text-[9px] font-mono tracking-widest uppercase px-2.5 py-1">
                      {blog.category}
                    </div>

                    <button
                      id={`bookmark-btn-${blog.id}`}
                      onClick={() => onToggleBookmark(blog.id)}
                      className="absolute top-4 right-4 p-2 bg-white/95 text-brand-dark border border-brand-dark/10 shadow-sm transition-colors cursor-pointer"
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-brand-orange stroke-brand-orange text-brand-orange' : 'stroke-brand-dark'}`} />
                    </button>
                  </div>

                  {/* Body Text */}
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-[9px] font-mono uppercase tracking-widest text-brand-orange mb-3 font-semibold">
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-brand-dark" />
                        By {blog.author.split(' ')[0]}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-brand-dark" />
                        {blog.readTime}
                      </span>
                    </div>

                    <h3 className="text-lg font-serif text-brand-dark mb-2 leading-snug hover:text-brand-orange transition-colors cursor-pointer font-medium" onClick={() => setSelectedPost(blog)}>
                      {blog.title}
                    </h3>
                    
                    <p className="text-xs text-brand-muted line-clamp-3 leading-relaxed mb-4 font-sans">
                      {blog.summary}
                    </p>
                  </div>
                </div>

                {/* Footer Interaction Stats */}
                <div className="px-6 py-4 bg-brand-bg border-t border-brand-dark/10 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-[10px] text-brand-muted">
                    <button
                      id={`like-blog-btn-${blog.id}`}
                      onClick={() => onLikePost(blog.id)}
                      className="flex items-center gap-1 hover:text-brand-orange transition-colors cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 text-brand-orange fill-transparent hover:fill-brand-orange" />
                      <span className="font-mono">{blog.likes}</span>
                    </button>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-brand-muted" />
                      <span className="font-mono">{blog.comments.length}</span>
                    </div>
                  </div>

                  <button
                    id={`read-article-btn-${blog.id}`}
                    onClick={() => setSelectedPost(blog)}
                    className="flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-widest text-brand-dark hover:text-brand-orange transition-colors cursor-pointer"
                  >
                    Read Post
                    <ArrowRight className="w-3.5 h-3.5 text-brand-orange" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {filteredBlogs.length === 0 && (
          <div className="text-center py-20 bg-white border border-brand-dark/10 rounded-none">
            <p className="text-sm text-brand-muted font-sans">No styling or branding articles found.</p>
          </div>
        )}

      </div>

      {/* Full Post Modal Overlay */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 bg-brand-dark/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-brand-dark/20 overflow-hidden shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col rounded-none"
            >
              <div className="flex justify-between items-center px-6 py-4 border-b border-brand-dark/10 bg-white sticky top-0">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-brand-orange" />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted">StyleLova Editorial</span>
                </div>
                <button
                  id="close-blog-modal"
                  onClick={() => setSelectedPost(null)}
                  className="p-1 text-brand-muted hover:bg-brand-light hover:text-brand-dark transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Container */}
              <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
                
                {/* Title & Author Info */}
                <div>
                  <h1 className="text-2xl sm:text-3xl font-serif text-brand-dark mb-4 font-medium leading-tight">
                    {selectedPost.title}
                  </h1>
                  <div className="flex items-center gap-4 text-[10px] font-mono text-brand-muted uppercase tracking-wider">
                    <span>By <strong className="text-brand-dark">{selectedPost.author}</strong></span>
                    <span>•</span>
                    <span>{selectedPost.date}</span>
                    <span>•</span>
                    <span>{selectedPost.readTime}</span>
                  </div>
                </div>

                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full aspect-[16/9] object-cover bg-brand-light border border-brand-dark/5"
                  referrerPolicy="no-referrer"
                />

                {/* Article Content */}
                <div className="text-xs text-brand-dark leading-relaxed whitespace-pre-line font-sans space-y-4">
                  {selectedPost.content}
                </div>

                {/* Interaction Row */}
                <div className="flex items-center justify-between border-y border-brand-dark/10 py-4 my-6">
                  <div className="flex items-center gap-4">
                    <button
                      id="modal-like-post-btn"
                      onClick={() => onLikePost(selectedPost.id)}
                      className="flex items-center gap-1.5 text-xs text-brand-muted hover:text-brand-orange font-semibold cursor-pointer"
                    >
                      <Heart className="w-4 h-4 text-brand-orange fill-transparent hover:fill-brand-orange" />
                      <span>Like Article ({selectedPost.likes})</span>
                    </button>
                    <button
                      id="modal-bookmark-post-btn"
                      onClick={() => onToggleBookmark(selectedPost.id)}
                      className="flex items-center gap-1.5 text-xs text-brand-muted hover:text-brand-orange font-semibold cursor-pointer"
                    >
                      <Bookmark className={`w-4 h-4 ${savedBlogIds.includes(selectedPost.id) ? 'fill-brand-orange text-brand-orange stroke-brand-orange' : ''}`} />
                      <span>{savedBlogIds.includes(selectedPost.id) ? 'Saved' : 'Save Article'}</span>
                    </button>
                  </div>
                  <span className="text-[10px] font-mono text-brand-muted uppercase tracking-wider bg-brand-light border border-brand-dark/10 px-2.5 py-1">
                    Category: {selectedPost.category}
                  </span>
                </div>

                {/* Comments Section */}
                <div className="space-y-6">
                  <h3 className="text-lg font-serif text-brand-dark font-medium">Comments ({selectedPost.comments.length})</h3>
                  
                  {/* Write a comment */}
                  <form onSubmit={handleCommentSubmit} className="space-y-3">
                    <textarea
                      id="comment-input"
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      rows={3}
                      placeholder="Share your thoughts or ask Shhalini a styling query..."
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none p-4 text-xs text-brand-dark focus:outline-none focus:border-brand-dark resize-none font-sans"
                    />
                    <div className="flex justify-end">
                      <button
                        id="submit-comment-btn"
                        type="submit"
                        disabled={!commentInput.trim()}
                        className="bg-brand-dark text-white disabled:opacity-40 disabled:pointer-events-none hover:bg-brand-orange px-4 py-2.5 text-[10px] font-mono font-bold uppercase tracking-widest rounded-none transition-colors cursor-pointer"
                      >
                        Post Comment
                      </button>
                    </div>
                  </form>

                  {/* List comments */}
                  <div className="space-y-4 pt-4 border-t border-brand-dark/10">
                    {selectedPost.comments.map((comment) => (
                      <div key={comment.id} className="flex gap-3 text-xs">
                        <img
                          src={comment.userAvatar}
                          alt={comment.userName}
                          className="w-8 h-8 rounded-none object-cover flex-shrink-0 border border-brand-dark/10"
                          referrerPolicy="no-referrer"
                        />
                        <div className="bg-brand-bg border border-brand-dark/10 rounded-none p-4 flex-grow">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-semibold text-brand-dark text-xs">{comment.userName}</span>
                            <span className="text-[9px] font-mono text-brand-muted uppercase">{comment.date}</span>
                          </div>
                          <p className="text-xs text-brand-muted leading-relaxed font-sans">
                            {comment.content}
                          </p>
                        </div>
                      </div>
                    ))}

                    {selectedPost.comments.length === 0 && (
                      <p className="text-xs text-brand-muted text-center italic py-4 font-sans">Be the first to leave an interactive comment!</p>
                    )}
                  </div>

                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
