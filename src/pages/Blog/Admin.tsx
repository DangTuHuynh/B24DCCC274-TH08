import { Button, Card, Col, Form, Input, Modal, PageHeader, Popconfirm, Row, Select, Space, Table, Tag, message } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useModel } from 'umi';
import './style.less';

const { TextArea } = Input;
const { Option } = Select;

const BlogAdmin = () => {
  const { posts, tags, addOrUpdatePost, deletePost, addTag, updateTag, deleteTag } = useModel('blog');
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [form] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const [editingPost, setEditingPost] = useState<any>(null);
  const [tagModal, setTagModal] = useState(false);
  const [editingTag, setEditingTag] = useState<any>(null);
  const [tagName, setTagName] = useState('');

  const filteredPosts = useMemo(() => {
    return posts
      .filter((post) => (statusFilter === 'all' ? true : post.status === statusFilter))
      .filter((post) => post.title.toLowerCase().includes(searchText.toLowerCase()))
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }, [posts, searchText, statusFilter]);

  useEffect(() => {
    if (!visible) {
      form.resetFields();
      setEditingPost(null);
    }
  }, [visible, form]);

  const handleOpen = (post?: any) => {
    setEditingPost(post || null);
    setVisible(true);
    form.setFieldsValue(
      post
        ? {
            title: post.title,
            slug: post.slug,
            summary: post.summary,
            content: post.content,
            coverImage: post.coverImage,
            tags: post.tags,
            status: post.status,
          }
        : {
            title: '',
            slug: '',
            summary: '',
            content: '',
            coverImage: '',
            tags: [],
            status: 'draft',
          },
    );
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      addOrUpdatePost({
        ...values,
        id: editingPost?.id,
        slug: values.slug.trim() || values.title,
      });
      setVisible(false);
      message.success('Lưu bài viết thành công');
    } catch (error) {
      // ignore
    }
  };

  const handleTagSave = () => {
    const name = tagName.trim();
    if (!name) {
      message.error('Tên thẻ không được để trống');
      return;
    }
    if (editingTag) {
      updateTag(editingTag.id, name);
      message.success('Cập nhật thẻ thành công');
    } else {
      addTag(name);
      message.success('Thêm thẻ thành công');
    }
    setTagName('');
    setEditingTag(null);
    setTagModal(false);
  };

  const columns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'published' ? 'green' : 'orange'}>{status === 'published' ? 'Đã đăng' : 'Nháp'}</Tag>
      ),
    },
    {
      title: 'Thẻ',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: string[]) => (
        <Space wrap>
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: 'Lượt xem',
      dataIndex: 'views',
      key: 'views',
      width: 120,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 130,
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 200,
      render: (_: any, record: any) => (
        <Space>
          <Button type='link' onClick={() => handleOpen(record)}>
            Sửa
          </Button>
          <Popconfirm title='Xác nhận xóa?' onConfirm={() => deletePost(record.id)}>
            <Button type='link' danger>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const tagColumns = [
    { title: 'Thẻ', dataIndex: 'name', key: 'name' },
    { title: 'Số bài', dataIndex: 'count', key: 'count', width: 100 },
    {
      title: 'Hành động',
      key: 'action',
      width: 210,
      render: (_: any, tag: any) => (
        <Space>
          <Button
            type='link'
            onClick={() => {
              setEditingTag(tag);
              setTagName(tag.name);
              setTagModal(true);
            }}
          >
            Sửa
          </Button>
          <Popconfirm title='Xóa thẻ này?' onConfirm={() => deleteTag(tag.id)}>
            <Button type='link' danger>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className='blog-page'>
      <PageHeader title='Quản lý bài viết' subTitle='Thêm, sửa, xóa và quản lý thẻ' />

      <Card className='blog-card-search'>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={8}>
            <Input
              allowClear
              placeholder='Tìm kiếm tiêu đề'
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
          </Col>
          <Col xs={24} sm={12} lg={8}>
            <Select
              value={statusFilter}
              onChange={(value) => setStatusFilter(value)}
              style={{ width: '100%' }}
            >
              <Option value='all'>Tất cả</Option>
              <Option value='published'>Đã đăng</Option>
              <Option value='draft'>Nháp</Option>
            </Select>
          </Col>
          <Col xs={24} sm={24} lg={8}>
            <Button type='primary' onClick={() => handleOpen()}>
              Thêm bài viết mới
            </Button>
            <Button style={{ marginLeft: 12 }} onClick={() => setTagModal(true)}>
              Quản lý thẻ
            </Button>
          </Col>
        </Row>
      </Card>

      <Card title='Danh sách bài viết' className='blog-admin-table'>
        <Table rowKey='id' columns={columns} dataSource={filteredPosts} pagination={{ pageSize: 8 }} />
      </Card>

      <Card title='Danh sách thẻ' className='blog-admin-table'>
        <Table rowKey='id' columns={tagColumns} dataSource={tags} pagination={false} />
      </Card>

      <Modal
        title={editingPost ? 'Sửa bài viết' : 'Thêm bài viết mới'}
        visible={visible}
        onOk={handleSave}
        onCancel={() => setVisible(false)}
        width={800}
      >
        <Form layout='vertical' form={form} initialValues={{ status: 'draft', tags: [] }}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name='title' label='Tiêu đề' rules={[{ required: true, message: 'Nhập tiêu đề' }]}> 
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name='slug' label='Slug' rules={[{ required: true, message: 'Nhập slug' }]}> 
                <Input placeholder='ví dụ: blog-ca-nhan' />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name='summary' label='Tóm tắt' rules={[{ required: true, message: 'Nhập tóm tắt' }]}> 
            <TextArea rows={2} />
          </Form.Item>
          <Form.Item name='coverImage' label='Ảnh đại diện' rules={[{ required: true, message: 'Nhập URL ảnh đại diện' }]}> 
            <Input placeholder='https://...' />
          </Form.Item>
          <Form.Item name='content' label='Nội dung Markdown' rules={[{ required: true, message: 'Nhập nội dung bài viết' }]}> 
            <TextArea rows={8} />
          </Form.Item>
          <Form.Item name='tags' label='Thẻ' rules={[{ required: true, message: 'Chọn hoặc nhập thẻ' }]}> 
            <Select mode='tags' placeholder='Chọn thẻ hoặc nhập mới' options={tags.map((tag) => ({ label: tag.name, value: tag.name }))} />
          </Form.Item>
          <Form.Item name='status' label='Trạng thái'> 
            <Select>
              <Option value='draft'>Nháp</Option>
              <Option value='published'>Đã đăng</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={editingTag ? 'Sửa thẻ' : 'Thêm thẻ mới'}
        visible={tagModal}
        onOk={handleTagSave}
        onCancel={() => {
          setTagModal(false);
          setEditingTag(null);
          setTagName('');
        }}
      >
        <Input
          placeholder='Tên thẻ'
          value={tagName}
          onChange={(event) => setTagName(event.target.value)}
        />
      </Modal>
    </div>
  );
};

export default BlogAdmin;
