import { useEffect, useState } from 'react';
import {
  authorInfo,
  buildPostSlug,
  buildTagList,
  createDefaultPost,
  loadPosts,
  loadTags,
  savePosts,
  saveTags,
  TBlogPost,
  TBlogTag,
} from '@/services/blog';

type BlogPostInput = Omit<TBlogPost, 'createdAt' | 'updatedAt' | 'views' | 'author'>;

export default () => {
  const [posts, setPosts] = useState<TBlogPost[]>([]);
  const [tags, setTags] = useState<TBlogTag[]>([]);

  useEffect(() => {
    const loadedPosts = loadPosts();
    const loadedTags = loadTags();
    setPosts(loadedPosts);
    setTags(loadedTags);
  }, []);

  const syncTags = (nextPosts: TBlogPost[], rawTags: TBlogTag[] = []) => {
    const nextTags = buildTagList(nextPosts, rawTags);
    setTags(nextTags);
    saveTags(nextTags);
    return nextTags;
  };

  const updateStoredPosts = (nextPosts: TBlogPost[]) => {
    setPosts(nextPosts);
    savePosts(nextPosts);
    syncTags(nextPosts, tags);
  };

  const addOrUpdatePost = (post: BlogPostInput) => {
    const normalizedTags = Array.from(new Set(post.tags.filter(Boolean).map((tag) => tag.trim())));
    const isEditing = Boolean(post.id);
    const slugItem = buildPostSlug(post.slug.trim() || post.title);

    if (isEditing) {
      const existing = posts.find((item) => item.id === post.id);
      if (!existing) {
        return null;
      }
      const updated = {
        ...existing,
        ...post,
        slug: slugItem,
        tags: normalizedTags,
        updatedAt: new Date().toISOString().slice(0, 10),
      } as TBlogPost;
      updateStoredPosts(posts.map((item) => (item.id === updated.id ? updated : item)));
      return updated;
    }

    const newPost = createDefaultPost({
      ...post,
      tags: normalizedTags,
      slug: slugItem,
      author: authorInfo.name,
    } as any);
    const nextPosts = [newPost, ...posts];
    updateStoredPosts(nextPosts);
    return newPost;
  };

  const deletePost = (id: string) => {
    const nextPosts = posts.filter((item) => item.id !== id);
    updateStoredPosts(nextPosts);
  };

  const getPostBySlug = (slug: string) => posts.find((post) => post.slug === slug);

  const incrementPostViews = (slug: string) => {
    const post = getPostBySlug(slug);
    if (!post) {
      return;
    }
    const nextPosts = posts.map((item) => (item.slug === slug ? { ...item, views: item.views + 1 } : item));
    updateStoredPosts(nextPosts);
  };

  const addTag = (name: string) => {
    const normalized = name.trim();
    if (!normalized) return;
    const exists = tags.find((tag) => tag.name.toLowerCase() === normalized.toLowerCase());
    if (exists) return;
    const nextTags = [...tags, { id: buildPostSlug(normalized), name: normalized, count: 0 }];
    setTags(nextTags);
    saveTags(nextTags);
  };

  const updateTag = (id: string, name: string) => {
    const normalized = name.trim();
    if (!normalized) return;
    const existing = tags.find((tag) => tag.id !== id && tag.name.toLowerCase() === normalized.toLowerCase());
    if (existing) return;

    const nextTags = tags.map((tag) => (tag.id === id ? { ...tag, name: normalized, id: buildPostSlug(normalized) } : tag));
    const nextPosts = posts.map((post) => ({
      ...post,
      tags: post.tags.map((tagName) => (tagName === tags.find((tag) => tag.id === id)?.name ? normalized : tagName)),
    }));
    setPosts(nextPosts);
    savePosts(nextPosts);
    const recalculated = syncTags(nextPosts, nextTags);
    setTags(recalculated);
  };

  const deleteTag = (id: string) => {
    const tagToDelete = tags.find((tag) => tag.id === id);
    if (!tagToDelete) return;
    const nextTags = tags.filter((tag) => tag.id !== id);
    const nextPosts = posts.map((post) => ({
      ...post,
      tags: post.tags.filter((tagItem) => tagItem !== tagToDelete.name),
    }));
    setPosts(nextPosts);
    savePosts(nextPosts);
    const recalculated = syncTags(nextPosts, nextTags);
    setTags(recalculated);
  };

  return {
    posts,
    tags,
    setPosts: updateStoredPosts,
    setTags,
    addOrUpdatePost,
    deletePost,
    getPostBySlug,
    incrementPostViews,
    addTag,
    updateTag,
    deleteTag,
  };
};
