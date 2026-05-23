import { useState, useEffect } from 'react';
import {
    Card,
    Table,
    Tag,
    Button,
    Input,
    Select,
    Modal,
    Form,
    Upload,
    Skeleton,
    Row,
    Col,
    message,
    Popconfirm,
    Switch,
    Avatar,
    Image,
} from 'antd';
import {
    Search,
    Plus,
    Edit,
    Trash2,
    Eye,
    FileText,
    Calendar,
    User,
    RefreshCw,
    Upload as UploadIcon,
    Image as ImageIcon,
} from 'lucide-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import dayjs from 'dayjs';

const { TextArea } = Input;

function ArticleManagement() {
    const [loading, setLoading] = useState(true);
    const [articles, setArticles] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterCategory, setFilterCategory] = useState('all');
    const [modalVisible, setModalVisible] = useState(false);
    const [editingArticle, setEditingArticle] = useState(null);
    const [previewVisible, setPreviewVisible] = useState(false);
    const [previewArticle, setPreviewArticle] = useState(null);

    const [form] = Form.useForm();

    useEffect(() => {
        fetchArticles();
    }, []);

    const fetchArticles = () => {
        setLoading(true);
        setTimeout(() => {
            setArticles([
                {
                    key: '1',
                    _id: '1',
                    title: '10 Kỹ năng cần có để trở thành Developer giỏi',
                    slug: '10-ky-nang-developer',
                    category: 'career',
                    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400',
                    excerpt:
                        'Trong thời đại công nghệ số, developer là một trong những nghề nghiệp được săn đón nhất...',
                    content: '<p>Nội dung bài viết...</p>',
                    author: 'Admin',
                    status: 'published',
                    views: 1234,
                    isFeature: true,
                    createdAt: '2024-01-15',
                    publishedAt: '2024-01-15',
                },
                {
                    key: '2',
                    _id: '2',
                    title: 'Cách viết CV ấn tượng thu hút nhà tuyển dụng',
                    slug: 'cach-viet-cv-an-tuong',
                    category: 'cv',
                    thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400',
                    excerpt: 'CV là ấn tượng đầu tiên của bạn với nhà tuyển dụng. Một CV ấn tượng...',
                    content: '<p>Nội dung bài viết...</p>',
                    author: 'Admin',
                    status: 'published',
                    views: 2345,
                    isFeature: true,
                    createdAt: '2024-01-10',
                    publishedAt: '2024-01-10',
                },
                {
                    key: '3',
                    _id: '3',
                    title: 'Xu hướng tuyển dụng IT năm 2024',
                    slug: 'xu-huong-tuyen-dung-2024',
                    category: 'trend',
                    thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400',
                    excerpt: 'Năm 2024 đánh dấu nhiều thay đổi lớn trong thị trường tuyển dụng IT...',
                    content: '<p>Nội dung bài viết...</p>',
                    author: 'Admin',
                    status: 'draft',
                    views: 0,
                    isFeature: false,
                    createdAt: '2024-01-20',
                    publishedAt: null,
                },
                {
                    key: '4',
                    _id: '4',
                    title: 'Phỏng vấn thành công: Bí quyết từ chuyên gia HR',
                    slug: 'phong-van-thanh-cong',
                    category: 'interview',
                    thumbnail: 'https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=400',
                    excerpt: 'Phỏng vấn là bước quan trọng quyết định bạn có nhận được công việc mơ ước hay không...',
                    content: '<p>Nội dung bài viết...</p>',
                    author: 'Admin',
                    status: 'published',
                    views: 890,
                    isFeature: false,
                    createdAt: '2024-01-08',
                    publishedAt: '2024-01-08',
                },
            ]);
            setLoading(false);
        }, 1000);
    };

    const handleCreate = () => {
        setEditingArticle(null);
        form.resetFields();
        setModalVisible(true);
    };

    const handleEdit = (record) => {
        setEditingArticle(record);
        form.setFieldsValue(record);
        setModalVisible(true);
    };

    const handleDelete = (record) => {
        message.success(`Đã xóa bài viết "${record.title}"`);
        fetchArticles();
    };

    const handlePreview = (record) => {
        setPreviewArticle(record);
        setPreviewVisible(true);
    };

    const handleSubmit = (values) => {
        if (editingArticle) {
            message.success('Đã cập nhật bài viết');
        } else {
            message.success('Đã tạo bài viết mới');
        }
        setModalVisible(false);
        form.resetFields();
        fetchArticles();
    };

    const handleToggleFeature = (record) => {
        message.success(`Đã ${record.isFeature ? 'bỏ' : 'đặt'} nổi bật cho bài "${record.title}"`);
        fetchArticles();
    };

    const handlePublish = (record) => {
        message.success(`Đã xuất bản bài "${record.title}"`);
        fetchArticles();
    };

    const categoryConfig = {
        career: { color: 'blue', text: 'Nghề nghiệp' },
        cv: { color: 'green', text: 'CV & Hồ sơ' },
        interview: { color: 'purple', text: 'Phỏng vấn' },
        trend: { color: 'orange', text: 'Xu hướng' },
        tips: { color: 'cyan', text: 'Mẹo hay' },
    };

    const statusConfig = {
        published: { color: 'green', text: 'Đã xuất bản' },
        draft: { color: 'default', text: 'Nháp' },
    };

    const columns = [
        {
            title: 'Bài viết',
            key: 'article',
            render: (_, record) => (
                <div className="flex items-center gap-3">
                    <Image
                        src={record.thumbnail}
                        alt={record.title}
                        width={80}
                        height={50}
                        className="rounded-lg object-cover"
                        preview={false}
                    />
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                            <p className="font-semibold text-gray-800 truncate max-w-xs">{record.title}</p>
                            {record.isFeature && <Tag color="gold">Nổi bật</Tag>}
                        </div>
                        <p className="text-xs text-gray-500 truncate max-w-sm">{record.excerpt}</p>
                    </div>
                </div>
            ),
        },
        {
            title: 'Danh mục',
            dataIndex: 'category',
            key: 'category',
            render: (category) => <Tag color={categoryConfig[category]?.color}>{categoryConfig[category]?.text}</Tag>,
        },
        {
            title: 'Lượt xem',
            dataIndex: 'views',
            key: 'views',
            render: (views) => (
                <span className="flex items-center gap-1">
                    <Eye size={14} className="text-blue-500" />
                    {views?.toLocaleString()}
                </span>
            ),
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            render: (status) => <Tag color={statusConfig[status]?.color}>{statusConfig[status]?.text}</Tag>,
        },
        {
            title: 'Ngày tạo',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (date) => (
                <span className="flex items-center gap-1 text-gray-500">
                    <Calendar size={14} />
                    {dayjs(date).format('DD/MM/YYYY')}
                </span>
            ),
        },
        {
            title: '',
            key: 'action',
            width: 150,
            render: (_, record) => (
                <div className="flex gap-1">
                    <Button type="text" icon={<Eye size={14} />} onClick={() => handlePreview(record)} />
                    <Button type="text" icon={<Edit size={14} />} onClick={() => handleEdit(record)} />
                    {record.status === 'draft' && (
                        <Button
                            type="text"
                            icon={<FileText size={14} />}
                            className="text-green-500"
                            onClick={() => handlePublish(record)}
                        />
                    )}
                    <Popconfirm title="Xác nhận xóa?" onConfirm={() => handleDelete(record)}>
                        <Button type="text" danger icon={<Trash2 size={14} />} />
                    </Popconfirm>
                </div>
            ),
        },
    ];

    const filteredData = articles.filter((article) => {
        const matchSearch = article.title?.toLowerCase().includes(searchText.toLowerCase());
        const matchStatus = filterStatus === 'all' || article.status === filterStatus;
        const matchCategory = filterCategory === 'all' || article.category === filterCategory;
        return matchSearch && matchStatus && matchCategory;
    });

    const stats = [
        { label: 'Tổng bài viết', value: articles.length, color: 'text-blue-600' },
        {
            label: 'Đã xuất bản',
            value: articles.filter((a) => a.status === 'published').length,
            color: 'text-green-600',
        },
        { label: 'Bản nháp', value: articles.filter((a) => a.status === 'draft').length, color: 'text-gray-600' },
        {
            label: 'Tổng lượt xem',
            value: articles.reduce((sum, a) => sum + (a.views || 0), 0).toLocaleString(),
            color: 'text-purple-600',
        },
    ];

    if (loading) {
        return (
            <div className="space-y-6">
                <Skeleton active paragraph={{ rows: 1 }} />
                <Skeleton active paragraph={{ rows: 8 }} />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Quản lý bài viết</h1>
                    <p className="text-gray-500 text-sm mt-1">Tạo và quản lý nội dung blog</p>
                </div>
                <div className="flex gap-2">
                    <Button icon={<RefreshCw size={16} />} onClick={fetchArticles}>
                        Làm mới
                    </Button>
                    <Button type="primary" icon={<Plus size={16} />} onClick={handleCreate}>
                        Tạo bài viết
                    </Button>
                </div>
            </div>

            {/* Stats */}
            <Row gutter={16}>
                {stats.map((stat, index) => (
                    <Col xs={12} sm={6} key={index}>
                        <Card className="text-center shadow-sm border-0">
                            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                            <p className="text-gray-500 text-sm">{stat.label}</p>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Filters */}
            <Card className="shadow-md border-0">
                <div className="flex flex-wrap items-center gap-4">
                    <Input
                        placeholder="Tìm theo tiêu đề..."
                        prefix={<Search size={16} className="text-gray-400" />}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        className="w-64"
                    />
                    <Select
                        value={filterCategory}
                        onChange={setFilterCategory}
                        options={[
                            { value: 'all', label: 'Tất cả danh mục' },
                            { value: 'career', label: 'Nghề nghiệp' },
                            { value: 'cv', label: 'CV & Hồ sơ' },
                            { value: 'interview', label: 'Phỏng vấn' },
                            { value: 'trend', label: 'Xu hướng' },
                            { value: 'tips', label: 'Mẹo hay' },
                        ]}
                        className="w-48"
                    />
                    <Select
                        value={filterStatus}
                        onChange={setFilterStatus}
                        options={[
                            { value: 'all', label: 'Tất cả trạng thái' },
                            { value: 'published', label: 'Đã xuất bản' },
                            { value: 'draft', label: 'Nháp' },
                        ]}
                        className="w-48"
                    />
                </div>
            </Card>

            {/* Table */}
            <Card className="shadow-md border-0">
                <Table columns={columns} dataSource={filteredData} pagination={{ pageSize: 10 }} rowKey="_id" />
            </Card>

            {/* Create/Edit Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <FileText className="text-blue-500" />
                        <span>{editingArticle ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}</span>
                    </div>
                }
                open={modalVisible}
                onCancel={() => setModalVisible(false)}
                footer={null}
                width={900}
            >
                <Form form={form} layout="vertical" onFinish={handleSubmit} className="mt-4">
                    <Row gutter={16}>
                        <Col span={16}>
                            <Form.Item
                                name="title"
                                label="Tiêu đề"
                                rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
                            >
                                <Input placeholder="Nhập tiêu đề bài viết" />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item
                                name="category"
                                label="Danh mục"
                                rules={[{ required: true, message: 'Vui lòng chọn danh mục' }]}
                            >
                                <Select
                                    options={[
                                        { value: 'career', label: 'Nghề nghiệp' },
                                        { value: 'cv', label: 'CV & Hồ sơ' },
                                        { value: 'interview', label: 'Phỏng vấn' },
                                        { value: 'trend', label: 'Xu hướng' },
                                        { value: 'tips', label: 'Mẹo hay' },
                                    ]}
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item name="excerpt" label="Mô tả ngắn">
                        <TextArea rows={2} placeholder="Mô tả ngắn về bài viết" />
                    </Form.Item>

                    <Form.Item name="thumbnail" label="Ảnh đại diện">
                        <Input placeholder="URL ảnh đại diện" prefix={<ImageIcon size={14} />} />
                    </Form.Item>

                    <div className="mt-4 mb-16">
                        <Form.Item name="content" label="Nội dung">
                            <ReactQuill theme="snow" style={{ height: 300 }} />
                        </Form.Item>
                    </div>

                    <Row gutter={16} className="mt-8">
                        <Col span={8}>
                            <Form.Item name="status" label="Trạng thái">
                                <Select
                                    defaultValue="draft"
                                    options={[
                                        { value: 'draft', label: 'Lưu nháp' },
                                        { value: 'published', label: 'Xuất bản ngay' },
                                    ]}
                                />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item name="isFeature" label="Nổi bật" valuePropName="checked">
                                <Switch />
                            </Form.Item>
                        </Col>
                    </Row>

                    <div className="flex justify-end gap-2 pt-4 border-t">
                        <Button onClick={() => setModalVisible(false)}>Hủy</Button>
                        <Button type="primary" htmlType="submit">
                            {editingArticle ? 'Cập nhật' : 'Tạo bài viết'}
                        </Button>
                    </div>
                </Form>
            </Modal>

            {/* Preview Modal */}
            <Modal
                title="Xem trước bài viết"
                open={previewVisible}
                onCancel={() => setPreviewVisible(false)}
                footer={null}
                width={800}
            >
                {previewArticle && (
                    <div className="space-y-4">
                        <Image
                            src={previewArticle.thumbnail}
                            alt={previewArticle.title}
                            className="w-full h-64 object-cover rounded-lg"
                        />
                        <div className="flex items-center gap-2">
                            <Tag color={categoryConfig[previewArticle.category]?.color}>
                                {categoryConfig[previewArticle.category]?.text}
                            </Tag>
                            <span className="text-gray-500 text-sm">
                                {dayjs(previewArticle.createdAt).format('DD/MM/YYYY')}
                            </span>
                            <span className="text-gray-500 text-sm">• {previewArticle.views} lượt xem</span>
                        </div>
                        <h2 className="text-2xl font-bold">{previewArticle.title}</h2>
                        <p className="text-gray-600">{previewArticle.excerpt}</p>
                        <div
                            className="prose max-w-none"
                            dangerouslySetInnerHTML={{ __html: previewArticle.content }}
                        />
                    </div>
                )}
            </Modal>
        </div>
    );
}

export default ArticleManagement;
