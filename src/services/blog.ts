export type TBlogStatus = 'draft' | 'published';

export interface TBlogPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  coverImage: string;
  tags: string[];
  status: TBlogStatus;
  createdAt: string;
  updatedAt: string;
  author: string;
  views: number;
}

export interface TBlogTag {
  id: string;
  name: string;
  count: number;
}

export interface TAuthorInfo {
  name: string;
  avatar: string;
  bio: string;
  skills: string[];
  socials: { label: string; url: string }[];
}

export const authorInfo: TAuthorInfo = {
  name: 'Huỳnh Đăng Tú',
  avatar: 'https://avatarngau.sbs/wp-content/uploads/2025/05/avatar-phong-canh-17.jpg',
  bio: 'Lập trình viên frontend thực hành với React, UmiJS và Ant Design. Đam mê xây dựng trải nghiệm web cá nhân, quản lý nội dung và giao diện thân thiện.',
  skills: ['React', 'UmiJS', 'Ant Design', 'TypeScript', 'Markdown'],
  socials: [
    { label: 'GitHub', url: 'https://github.com/DangTuHuynh' },
  ],
};

const STORAGE_POSTS = 'th08_blog_posts';
const STORAGE_TAGS = 'th08_blog_tags';

const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

const createId = () => `${Date.now()}-${Math.round(Math.random() * 10000)}`;

const createSummary = (content: string) => {
  const trimmed = content.replace(/\n/g, ' ').trim();
  return trimmed.length > 160 ? `${trimmed.slice(0, 157)}...` : trimmed;
};

const defaultPosts: TBlogPost[] = [
  {
    id: createId(),
    slug: 'blog-ca-nhan-cho-nguoi-lap-trinh',
    title: 'Blog cá nhân cho người lập trình',
    summary: 'Khám phá cách xây dựng blog cá nhân với Markdown, quản lý nội dung và giao diện đẹp mắt.',
    content: `# Blog cá nhân

Đây là bài viết giới thiệu blog cá nhân. Nội dung được viết bằng Markdown và hiển thị đẹp trên trang chi tiết.

## Nội dung

- Markdown support
- Hình ảnh đại diện
- Thẻ tag
- Tìm kiếm và lọc

## Kết luận

Blog cá nhân là nơi thể hiện kỹ năng, chia sẻ kiến thức và quản lý nội dung dễ dàng.
`,
    coverImage: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80',
    tags: ['Markdown', 'Web', 'React'],
    status: 'published',
    createdAt: '2026-04-01',
    updatedAt: '2026-04-01',
    author: authorInfo.name,
    views: 0,
  },
  {
    id: createId(),
    slug: 'quan-ly-bai-viet-voi-ant-design',
    title: 'Quản lý bài viết với Ant Design',
    summary: 'Hướng dẫn tạo trang quản lý bài viết với bảng, tìm kiếm, lọc trạng thái, thêm sửa xóa bằng modal.',
    content: `# Quản lý bài viết

Trong trang quản lý bài viết, bạn có thể:

- Tìm kiếm tiêu đề
- Lọc trạng thái Nháp / Đã đăng
- Thêm bài viết mới
- Sửa bài viết hiện có
- Xóa bài viết với xác nhận

## Lợi ích

Giúp người dùng kiểm soát nội dung blog một cách nhanh chóng.
`,
    coverImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    tags: ['Ant Design', 'UmiJS', 'Web'],
    status: 'published',
    createdAt: '2026-04-05',
    updatedAt: '2026-04-05',
    author: authorInfo.name,
    views: 0,
  },
  {
    id: createId(),
    slug: 'huong-dan-su-dung-markdown',
    title: 'Hướng dẫn sử dụng Markdown',
    summary: 'Markdown giúp viết nội dung nhanh, dễ đọc và chuyển sang HTML một cách tự động.',
    content: `# Markdown

Markdown là một ngôn ngữ đánh dấu nhẹ. Ví dụ:

- **Đậm**
- *Nghiêng*
- [Link](https://github.com)
- code

## Lợi ích

Markdown rất phù hợp cho nội dung blog, ghi chú và tài liệu.
`,
    coverImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    tags: ['Markdown', 'Documentation'],
    status: 'draft',
    createdAt: '2026-04-08',
    updatedAt: '2026-04-08',
    author: authorInfo.name,
    views: 0,
  },
  {
    id: createId(),
    slug: 'loc-va-phan-trang-bai-viet-tren-blog',
    title: 'Lọc và phân trang bài viết trên Blog',
    summary: 'Thiết lập tìm kiếm nhanh, lọc theo thẻ và phân trang để hiển thị 9 bài mỗi trang.',
    content: `# Lọc và phân trang

Trong trang chủ, danh sách bài viết được hiển thị theo thẻ Card và phân trang mỗi 9 bài.

## Tính năng

- Tìm kiếm tự động debounce 300ms
- Lọc theo thẻ tag
- Hiển thị thông tin tác giả, ngày đăng và lượt xem
`,
    coverImage: 'https://images.unsplash.com/photo-1496307653780-42ee777d4833?auto=format&fit=crop&w=900&q=80',
    tags: ['Pagination', 'Search', 'Web'],
    status: 'published',
    createdAt: '2026-04-10',
    updatedAt: '2026-04-10',
    author: authorInfo.name,
    views: 0,
  },
  {
    id: createId(),
    slug: 'gioi-thieu-tac-gia-blog',
    title: 'Giới thiệu tác giả Blog',
    summary: 'Tìm hiểu thông tin tác giả, kỹ năng và mục tiêu khi xây dựng blog cá nhân.',
    content: `# Giới thiệu tác giả

Tôi là một lập trình viên frontend và thích xây dựng trải nghiệm web hấp dẫn.

## Kỹ năng

- React
- UmiJS
- Ant Design
- TypeScript

## Mục tiêu

Xây dựng ứng dụng blog cá nhân để tự học và chia sẻ kiến thức.
`,
    coverImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
    tags: ['About', 'Profile'],
    status: 'published',
    createdAt: '2026-04-12',
    updatedAt: '2026-04-12',
    author: authorInfo.name,
    views: 0,
  },
];

const defaultTags: TBlogTag[] = [
  { id: 'markdown', name: 'Markdown', count: 2 },
  { id: 'web', name: 'Web', count: 3 },
  { id: 'react', name: 'React', count: 1 },
  { id: 'ant-design', name: 'Ant Design', count: 1 },
  { id: 'umijs', name: 'UmiJS', count: 1 },
  { id: 'pagination', name: 'Pagination', count: 1 },
  { id: 'search', name: 'Search', count: 1 },
  { id: 'documentation', name: 'Documentation', count: 1 },
  { id: 'about', name: 'About', count: 1 },
  { id: 'profile', name: 'Profile', count: 1 },
];

export const buildTagList = (posts: TBlogPost[], rawTags: TBlogTag[] = []): TBlogTag[] => {
  const countMap: Record<string, number> = {};
  posts.forEach((post) => {
    post.tags.forEach((tag) => {
      const name = tag.trim();
      if (!name) return;
      countMap[name] = (countMap[name] || 0) + 1;
    });
  });

  const allNames = new Set(rawTags.map((tag) => tag.name));
  Object.keys(countMap).forEach((name) => allNames.add(name));

  return Array.from(allNames)
    .sort((a, b) => a.localeCompare(b, 'vi'))
    .map((name) => ({
      id: slugify(name),
      name,
      count: countMap[name] || 0,
    }));
};

export const loadPosts = (): TBlogPost[] => {
  if (typeof window === 'undefined') {
    return defaultPosts;
  }
  try {
    const payload = localStorage.getItem(STORAGE_POSTS);
    if (!payload) {
      localStorage.setItem(STORAGE_POSTS, JSON.stringify(defaultPosts));
      return defaultPosts;
    }
    return JSON.parse(payload) as TBlogPost[];
  } catch {
    return defaultPosts;
  }
};

export const loadTags = (): TBlogTag[] => {
  if (typeof window === 'undefined') {
    return defaultTags;
  }
  try {
    const payload = localStorage.getItem(STORAGE_TAGS);
    if (!payload) {
      localStorage.setItem(STORAGE_TAGS, JSON.stringify(defaultTags));
      return defaultTags;
    }
    const stored = JSON.parse(payload) as TBlogTag[];
    return buildTagList(loadPosts(), stored);
  } catch {
    return defaultTags;
  }
};

export const savePosts = (posts: TBlogPost[]) => {
  localStorage.setItem(STORAGE_POSTS, JSON.stringify(posts));
};

export const saveTags = (tags: TBlogTag[]) => {
  localStorage.setItem(STORAGE_TAGS, JSON.stringify(tags));
};

export const createDefaultPost = (post: Omit<TBlogPost, 'id' | 'views' | 'createdAt' | 'updatedAt'>): TBlogPost => ({
  ...post,
  id: createId(),
  createdAt: new Date().toISOString().slice(0, 10),
  updatedAt: new Date().toISOString().slice(0, 10),
  views: 0,
});

export const createPostSummary = (content: string) => createSummary(content);

export const buildPostSlug = (title: string) => slugify(title);
