import { Badge, Card, Col, Empty, Input, PageHeader, Pagination, Row, Space, Tag } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'umi';
import { useModel } from 'umi';
import './style.less';

const PAGE_SIZE = 9;

const BlogHome = () => {
  const { posts, tags } = useModel('blog');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState<string>('');
  const [page, setPage] = useState(1);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(searchTerm.trim().toLowerCase()), 300);
    return () => window.clearTimeout(timer);
  }, [searchTerm]);

  const visiblePosts = useMemo(() => {
    return posts
      .filter((post) => post.status === 'published')
      .filter((post) => (activeTag ? post.tags.includes(activeTag) : true))
      .filter((post => {
        if (!debouncedSearch) {
          return true;
        }
        const text = `${post.title} ${post.summary} ${post.content}`.toLowerCase();
        return text.includes(debouncedSearch);
      }))
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }, [activeTag, debouncedSearch, posts]);

  const pageItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return visiblePosts.slice(start, start + PAGE_SIZE);
  }, [page, visiblePosts]);

  useEffect(() => {
    setPage(1);
  }, [activeTag, debouncedSearch]);

  return (
    <div className='blog-page'>
      <PageHeader title='Blog cá nhân' subTitle='Viết bài, quản lý nội dung và đọc bài viết' />

      <Card className='blog-card-search'>
        <Space direction='vertical' style={{ width: '100%' }}>
          <Input.Search
            allowClear
            placeholder='Tìm kiếm bài viết...'
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            enterButton
          />
          <div className='blog-tags-row'>
            <Badge count={visiblePosts.length} overflowCount={999} />
            <Space wrap>
              <Tag
                color={!activeTag ? 'geekblue' : undefined}
                onClick={() => setActiveTag('')}
                className='blog-tag-pill'
              >
                Tất cả
              </Tag>
              {tags.map((tag) => (
                <Tag
                  key={tag.id}
                  color={activeTag === tag.name ? 'geekblue' : 'default'}
                  onClick={() => setActiveTag(tag.name)}
                  className='blog-tag-pill'
                >
                  {tag.name} ({tag.count})
                </Tag>
              ))}
            </Space>
          </div>
        </Space>
      </Card>

      <Row gutter={[16, 16]}>
        {pageItems.length > 0 ? (
          pageItems.map((post) => (
            <Col key={post.id} xs={24} sm={12} lg={8}>
              <Link to={`/blog/${post.slug}`}>
                <Card
                  hoverable
                  cover={<img alt={post.title} src={post.coverImage} className='blog-card-cover' />}
                  className='blog-card-item'
                >
                  <div className='blog-card-meta'>
                    <h3>{post.title}</h3>
                    <p>{post.summary}</p>
                  </div>
                  <div className='blog-card-footer'>
                    <span>{post.author}</span>
                    <span>{post.createdAt}</span>
                  </div>
                  <div className='blog-card-tags'>
                    {post.tags.map((tag) => (
                      <Tag key={`${post.id}-${tag}`} color='processing'>
                        {tag}
                      </Tag>
                    ))}
                  </div>
                </Card>
              </Link>
            </Col>
          ))
        ) : (
          <Col span={24}>
            <Empty description='Không tìm thấy bài viết phù hợp' />
          </Col>
        )}
      </Row>

      <div className='blog-pagination'>
        <Pagination
          current={page}
          pageSize={PAGE_SIZE}
          total={visiblePosts.length}
          onChange={setPage}
          showSizeChanger={false}
        />
      </div>
    </div>
  );
};

export default BlogHome;
