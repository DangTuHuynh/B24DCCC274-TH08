import { Badge, Button, Card, Col, PageHeader, Row, Space, Tag, Typography } from 'antd';
import { ArrowLeftOutlined, EyeOutlined } from '@ant-design/icons';
import { useEffect } from 'react';
import { Link } from 'umi';
import { useModel } from 'umi';
import ReactMarkdown from 'react-markdown';
import './style.less';

const { Paragraph, Text, Title } = Typography;

interface DetailProps {
  match?: {
    params: {
      slug?: string;
    };
  };
}

const BlogDetail = ({ match }: DetailProps) => {
  const slug = match?.params?.slug || '';
  const { getPostBySlug, incrementPostViews, posts } = useModel('blog');
  const post = getPostBySlug(slug);

  useEffect(() => {
    if (!post) {
      return;
    }
    incrementPostViews(post.slug);
  }, [post?.slug, incrementPostViews]);

  if (!post) {
    return (
      <Card>
        <Title level={3}>Bài viết không tồn tại</Title>
        <Button type='primary'>
          <Link to='/blog'>Quay về danh sách</Link>
        </Button>
      </Card>
    );
  }

  const related = posts
    .filter((item) => item.slug !== post.slug && item.status === 'published')
    .filter((item) => item.tags.some((tag) => post.tags.includes(tag)))
    .slice(0, 3);

  return (
    <div className='blog-detail-page'>
      <PageHeader
        onBack={() => window.history.back()}
        title={post.title}
        subTitle={`Đăng bởi ${post.author} • ${post.createdAt}` }
      />

      <Card className='blog-detail-header' cover={<img alt={post.title} src={post.coverImage} className='blog-detail-cover' />}>
        <Row gutter={[16, 16]} align='middle'>
          <Col flex='auto'>
            <Space direction='vertical'>
              <Title level={2}>{post.title}</Title>
              <Paragraph>{post.summary}</Paragraph>
              <Space wrap>
                {post.tags.map((tag) => (
                  <Tag key={tag} color='processing'>
                    {tag}
                  </Tag>
                ))}
              </Space>
            </Space>
          </Col>
          <Col>
            <Badge count={post.views} showZero color='#52c41a'>
              <Space>
                <EyeOutlined />
                <Text>lượt xem</Text>
              </Space>
            </Badge>
          </Col>
        </Row>
      </Card>

      <Card className='blog-detail-content'>
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </Card>

      <div className='blog-detail-bottom'>
        <Button type='default'>
          <Link to='/blog'>
            <ArrowLeftOutlined /> Quay về danh sách
          </Link>
        </Button>
      </div>

      {related.length > 0 && (
        <Card title='Bài viết liên quan' className='blog-related-card'>
          <Row gutter={[16, 16]}>
            {related.map((item) => (
              <Col key={item.id} xs={24} sm={12} lg={8}>
                <Card hoverable size='small' className='blog-related-item'>
                  <Link to={`/blog/${item.slug}`}> 
                    <img src={item.coverImage} alt={item.title} className='blog-related-cover' />
                    <Title level={5}>{item.title}</Title>
                    <Paragraph ellipsis={{ rows: 2 }}>{item.summary}</Paragraph>
                  </Link>
                </Card>
              </Col>
            ))}
          </Row>
        </Card>
      )}
    </div>
  );
};

export default BlogDetail;
