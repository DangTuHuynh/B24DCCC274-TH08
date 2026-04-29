import { Avatar, Card, Col, Divider, PageHeader, Row, Space, Tag, Typography } from 'antd';
import { GithubOutlined, LinkedinOutlined, UserOutlined } from '@ant-design/icons';
import { authorInfo } from '@/services/blog';
import './style.less';

const { Paragraph, Title } = Typography;

const BlogAbout = () => {
  return (
    <div className='blog-page'>
      <PageHeader title='Giới thiệu tác giả' subTitle='Thông tin cá nhân và kỹ năng' />
      <Card className='blog-about-card'>
        <Row gutter={[24, 24]} align='middle'>
          <Col xs={24} sm={8} className='blog-about-avatar'>
            <Avatar size={180} src={authorInfo.avatar} icon={<UserOutlined />} />
          </Col>
          <Col xs={24} sm={16}>
            <Title level={2}>{authorInfo.name}</Title>
            <Paragraph>{authorInfo.bio}</Paragraph>
            <Divider />
            <Title level={4}>Kỹ năng</Title>
            <Space wrap>
              {authorInfo.skills.map((skill) => (
                <Tag key={skill} color='blue'>
                  {skill}
                </Tag>
              ))}
            </Space>
            <Divider />
            <Title level={4}>Mạng xã hội</Title>
            <Space direction='vertical'>
              {authorInfo.socials.map((social) => (
                <a key={social.label} href={social.url} target='_blank' rel='noreferrer'>
                  {social.label === 'GitHub' ? <GithubOutlined /> : <LinkedinOutlined />} {social.label}
                </a>
              ))}
            </Space>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default BlogAbout;
