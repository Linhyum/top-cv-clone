import { useEffect, useState } from 'react';
import { Card, Tag, Empty, Skeleton, Avatar, Tooltip, Button, Modal, Divider } from 'antd';
import {
    Briefcase,
    MapPin,
    DollarSign,
    Calendar,
    Clock,
    Building2,
    FileText,
    Eye,
    CheckCircle,
    XCircle,
    AlertCircle,
    Phone,
    Mail,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import { requestGetJobApplicationsByUser } from '../../config/applicationRequest';
import { requestCreateConversation } from '../../config/ConversationRequest';

function UserJob() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedApp, setSelectedApp] = useState(null);
    const [detailModal, setDetailModal] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const res = await requestGetJobApplicationsByUser();
                setApplications(res.metadata || []);
            } catch (error) {
                console.error('Error fetching applications:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const statusConfig = {
        pending: { color: 'gold', text: 'Chờ xem xét', icon: <Clock size={14} /> },
        reviewing: { color: 'blue', text: 'Đang xem xét', icon: <Eye size={14} /> },
        interview: { color: 'purple', text: 'Mời phỏng vấn', icon: <CheckCircle size={14} /> },
        accepted: { color: 'green', text: 'Đã chấp nhận', icon: <CheckCircle size={14} /> },
        rejected: { color: 'red', text: 'Bị từ chối', icon: <XCircle size={14} /> },
    };

    const formatSalary = (min, max) => {
        if (!min && !max) return 'Thỏa thuận';
        const formatNum = (num) => (num / 1000000).toFixed(0);
        return `${formatNum(min)} - ${formatNum(max)} triệu`;
    };

    const handleViewDetail = (app) => {
        setSelectedApp(app);
        setDetailModal(true);
    };

    const handleCreateConversation = async (app) => {
        try {
            const data = {
                _id: app.companyId._id,
            };
            await requestCreateConversation(data);
        } catch (error) {
            console.log(error);
        }
    };

    if (loading) {
        return (
            <div className="space-y-4 p-4">
                <Skeleton active paragraph={{ rows: 3 }} />
                <Skeleton active paragraph={{ rows: 3 }} />
                <Skeleton active paragraph={{ rows: 3 }} />
            </div>
        );
    }

    return (
        <div className="p-4 space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Việc làm đã ứng tuyển</h1>
                <p className="text-gray-500 mt-1">Theo dõi trạng thái các đơn ứng tuyển của bạn</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="text-center border-0 shadow-sm">
                    <p className="text-2xl font-bold text-blue-600">{applications.length}</p>
                    <p className="text-gray-500 text-sm">Tổng đơn</p>
                </Card>
                <Card className="text-center border-0 shadow-sm">
                    <p className="text-2xl font-bold text-yellow-600">
                        {applications.filter((a) => a.status === 'pending' || a.status === 'reviewing').length}
                    </p>
                    <p className="text-gray-500 text-sm">Đang chờ</p>
                </Card>
                <Card className="text-center border-0 shadow-sm">
                    <p className="text-2xl font-bold text-purple-600">
                        {applications.filter((a) => a.status === 'interview').length}
                    </p>
                    <p className="text-gray-500 text-sm">Mời phỏng vấn</p>
                </Card>
                <Card className="text-center border-0 shadow-sm">
                    <p className="text-2xl font-bold text-green-600">
                        {applications.filter((a) => a.status === 'accepted').length}
                    </p>
                    <p className="text-gray-500 text-sm">Đã chấp nhận</p>
                </Card>
            </div>

            {/* Applications List */}
            {applications.length > 0 ? (
                <div className="space-y-4">
                    {applications.map((app) => (
                        <Card
                            key={app._id}
                            className="shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                        >
                            <div className="flex flex-col md:flex-row gap-4">
                                {/* Company Logo */}
                                <div className="flex-shrink-0">
                                    <Avatar
                                        size={64}
                                        src={
                                            app.companyId?.companyLogo
                                                ? `${import.meta.env.VITE_API_URL}/uploads/${app.companyId.companyLogo}`
                                                : null
                                        }
                                        className="bg-blue-100"
                                    >
                                        {app.companyId?.companyName?.charAt(0)}
                                    </Avatar>
                                </div>

                                {/* Job Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 flex-wrap">
                                        <div>
                                            <Link
                                                to={`/detail/${app.jobId?._id}`}
                                                className="text-lg font-semibold text-gray-800 hover:text-blue-600"
                                            >
                                                {app.jobId?.title}
                                            </Link>
                                            <p className="text-gray-600 mt-1 flex items-center gap-2">
                                                <Building2 size={14} />
                                                {app.companyId?.companyName}
                                            </p>
                                        </div>
                                        <Tag
                                            color={statusConfig[app.status]?.color}
                                            className="flex items-center gap-1"
                                        >
                                            {statusConfig[app.status]?.icon}
                                            {statusConfig[app.status]?.text || app.status}
                                        </Tag>
                                    </div>

                                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <MapPin size={14} />
                                            {app.jobId?.location}
                                        </span>
                                        <span className="flex items-center gap-1 text-green-600 font-medium">
                                            <DollarSign size={14} />
                                            {formatSalary(app.jobId?.salaryMin, app.jobId?.salaryMax)}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Calendar size={14} />
                                            Ứng tuyển: {dayjs(app.createdAt).format('DD/MM/YYYY')}
                                        </span>
                                    </div>

                                    {/* Interview Info */}
                                    {app.status === 'interview' && app.interview && (
                                        <div className="mt-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                                            <p className="font-medium text-purple-700 flex items-center gap-2">
                                                <AlertCircle size={16} />
                                                Lịch phỏng vấn
                                            </p>
                                            <div className="mt-2 text-sm text-purple-600 space-y-1">
                                                <p>
                                                    📅 Ngày: {dayjs(app.interview.date).format('DD/MM/YYYY')} -{' '}
                                                    {dayjs(app.interview.time).format('HH:mm')}
                                                </p>
                                                <p>📍 Địa điểm: {app.interview.location}</p>
                                                {app.interview.notes && <p>📝 Ghi chú: {app.interview.notes}</p>}
                                            </div>
                                        </div>
                                    )}

                                    {/* Rejection Info */}
                                    {app.status === 'rejected' && app.rejection?.reason && (
                                        <div className="mt-3 p-3 bg-red-50 rounded-lg border border-red-200">
                                            <p className="font-medium text-red-700 flex items-center gap-2">
                                                <XCircle size={16} />
                                                Lý do từ chối
                                            </p>
                                            <p className="mt-1 text-sm text-red-600">{app.rejection.reason}</p>
                                        </div>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="flex-shrink-0 flex flex-col gap-2">
                                    <Button icon={<Eye size={14} />} onClick={() => handleViewDetail(app)}>
                                        Chi tiết
                                    </Button>
                                    <Button icon={<Eye size={14} />} onClick={() => handleCreateConversation(app)}>
                                        Nhắn tin
                                    </Button>
                                    <Link to={`/detail/${app.jobId?._id}`}>
                                        <Button type="primary" icon={<Briefcase size={14} />} block>
                                            Xem việc làm
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                <Card className="border-0 shadow-sm">
                    <Empty
                        description={
                            <div className="text-center">
                                <p className="text-gray-500">Bạn chưa ứng tuyển vào công việc nào</p>
                                <Link to="/">
                                    <Button type="primary" className="mt-4">
                                        Tìm việc ngay
                                    </Button>
                                </Link>
                            </div>
                        }
                    />
                </Card>
            )}

            {/* Detail Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <FileText className="text-blue-500" />
                        <span>Chi tiết đơn ứng tuyển</span>
                    </div>
                }
                open={detailModal}
                onCancel={() => setDetailModal(false)}
                footer={null}
                width={600}
            >
                {selectedApp && (
                    <div className="space-y-4 py-4">
                        {/* Job Info */}
                        <div>
                            <h3 className="font-semibold text-lg">{selectedApp.jobId?.title}</h3>
                            <p className="text-gray-500">{selectedApp.companyId?.companyName}</p>
                        </div>

                        <Divider />

                        {/* Application Info */}
                        <div className="space-y-3">
                            <h4 className="font-medium text-gray-700">Thông tin ứng tuyển</h4>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                                <div className="flex items-center gap-2">
                                    <Mail size={14} className="text-gray-400" />
                                    <span>{selectedApp.email}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Phone size={14} className="text-gray-400" />
                                    <span>{selectedApp.phone}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <Calendar size={14} className="text-gray-400" />
                                <span>Ngày ứng tuyển: {dayjs(selectedApp.createdAt).format('DD/MM/YYYY HH:mm')}</span>
                            </div>
                        </div>

                        <Divider />

                        {/* Status */}
                        <div>
                            <h4 className="font-medium text-gray-700 mb-2">Trạng thái</h4>
                            <Tag
                                color={statusConfig[selectedApp.status]?.color}
                                className="flex items-center gap-1 w-fit"
                            >
                                {statusConfig[selectedApp.status]?.icon}
                                {statusConfig[selectedApp.status]?.text || selectedApp.status}
                            </Tag>
                        </div>

                        {/* Cover Letter */}
                        {selectedApp.coverLetter && (
                            <>
                                <Divider />
                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Thư giới thiệu</h4>
                                    <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg">
                                        {selectedApp.coverLetter}
                                    </p>
                                </div>
                            </>
                        )}

                        {/* Interview Info */}
                        {selectedApp.status === 'interview' && selectedApp.interview && (
                            <>
                                <Divider />
                                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                                    <h4 className="font-medium text-purple-700 mb-3 flex items-center gap-2">
                                        <AlertCircle size={16} />
                                        Thông tin phỏng vấn
                                    </h4>
                                    <div className="space-y-2 text-sm text-purple-600">
                                        <p>
                                            📅 <strong>Thời gian:</strong>{' '}
                                            {dayjs(selectedApp.interview.date).format('DD/MM/YYYY')} -{' '}
                                            {dayjs(selectedApp.interview.time).format('HH:mm')}
                                        </p>
                                        <p>
                                            📍 <strong>Địa điểm:</strong> {selectedApp.interview.location}
                                        </p>
                                        {selectedApp.interview.notes && (
                                            <p>
                                                📝 <strong>Ghi chú:</strong> {selectedApp.interview.notes}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </>
                        )}

                        {/* CV Link */}
                        <Divider />
                        <div className="flex justify-end gap-2">
                            {selectedApp.cvId && (
                                <Button
                                    icon={<FileText size={14} />}
                                    onClick={() =>
                                        window.open(
                                            `${import.meta.env.VITE_API_URL}/uploads/${selectedApp.cvId}`,
                                            '_blank',
                                        )
                                    }
                                >
                                    Xem CV đã nộp
                                </Button>
                            )}
                            <Link to={`/detail/${selectedApp.jobId?._id}`}>
                                <Button type="primary" icon={<Briefcase size={14} />}>
                                    Xem việc làm
                                </Button>
                            </Link>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}

export default UserJob;
