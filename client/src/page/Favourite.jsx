import { useEffect, useState } from 'react';
import { Card, Empty, Skeleton, Avatar, Button, message, Popconfirm } from 'antd';
import { Heart, MapPin, DollarSign, Calendar, Clock, Building2, Briefcase, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import { requestGetFavouriteByUserId, requestCreateFavourite } from '../config/FavouriteRequest';

function Favourite() {
    const [favourites, setFavourites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await requestGetFavouriteByUserId();
            setFavourites(res.metadata || []);
        } catch (error) {
            console.error('Error fetching favourites:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveFavourite = async (jobId) => {
        try {
            await requestCreateFavourite({ jobId });
            message.success('Đã xóa khỏi danh sách yêu thích');
            // Remove from local state
            setFavourites((prev) => prev.filter((fav) => fav.jobId?._id !== jobId));
        } catch (error) {
            fetchData();
            message.error('Đã xóa khỏi danh sách yêu thích');
        }
    };

    const formatSalary = (min, max, negotiable) => {
        if (negotiable) return 'Thương lượng';
        if (!min && !max) return 'Thỏa thuận';
        const formatNum = (num) => (num / 1000000).toFixed(0);
        return `${formatNum(min)} - ${formatNum(max)} triệu`;
    };

    const getJobTypeLabel = (type) => {
        const types = {
            'full-time': 'Toàn thời gian',
            'part-time': 'Bán thời gian',
            contract: 'Hợp đồng',
            internship: 'Thực tập',
            remote: 'Từ xa',
        };
        return types[type] || type;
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
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                        Việc làm yêu thích
                    </h1>
                    <p className="text-gray-500 mt-1">Bạn đã lưu {favourites.length} công việc</p>
                </div>
            </div>

            {/* Favourites List */}
            {favourites.length > 0 ? (
                <div className="space-y-4">
                    {favourites.map((fav) => {
                        const job = fav.jobId;
                        if (!job) return null;

                        return (
                            <Card
                                key={fav._id}
                                className="shadow-sm border border-gray-100 hover:shadow-md transition-shadow hover:border-red-200"
                            >
                                <div className="flex flex-col md:flex-row gap-4">
                                    {/* Company Logo */}
                                    <div className="flex-shrink-0">
                                        <Avatar
                                            size={64}
                                            src={
                                                job.companyId?.companyLogo
                                                    ? `${import.meta.env.VITE_API_URL}/uploads/logo/${
                                                          job.companyId.companyLogo
                                                      }`
                                                    : null
                                            }
                                            className="bg-red-100"
                                        >
                                            <Building2 className="w-6 h-6" />
                                        </Avatar>
                                    </div>

                                    {/* Job Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2 flex-wrap">
                                            <div>
                                                <Link
                                                    to={`/detail/${job._id}`}
                                                    className="text-lg font-semibold text-gray-800 hover:text-red-600 transition-colors"
                                                >
                                                    {job.title}
                                                </Link>
                                                <p className="text-gray-600 mt-1 flex items-center gap-2">
                                                    <Building2 size={14} />
                                                    {job.companyId?.companyName || 'Chưa cập nhật'}
                                                </p>
                                            </div>
                                            {job.isBoosted && (
                                                <span className="px-2 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs rounded-full font-medium">
                                                    🔥 Hot
                                                </span>
                                            )}
                                        </div>

                                        <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
                                            <span className="flex items-center gap-1">
                                                <MapPin size={14} />
                                                {job.location}
                                            </span>
                                            <span className="flex items-center gap-1 text-green-600 font-medium">
                                                <DollarSign size={14} />
                                                {formatSalary(job.salaryMin, job.salaryMax, job.salaryNegotiable)}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock size={14} />
                                                {getJobTypeLabel(job.type)}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Calendar size={14} />
                                                Hạn: {dayjs(job.deadline).format('DD/MM/YYYY')}
                                            </span>
                                        </div>

                                        <div className="mt-2 text-xs text-gray-400">
                                            Đã lưu: {dayjs(fav.createdAt).format('DD/MM/YYYY HH:mm')}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex-shrink-0 flex flex-col gap-2">
                                        <Link to={`/detail/${job._id}`}>
                                            <Button type="primary" icon={<Briefcase size={14} />} block>
                                                Xem chi tiết
                                            </Button>
                                        </Link>
                                        <Popconfirm
                                            title="Xóa khỏi yêu thích?"
                                            description="Bạn có chắc muốn xóa công việc này khỏi danh sách yêu thích?"
                                            onConfirm={() => handleRemoveFavourite(job._id)}
                                            okText="Xóa"
                                            cancelText="Hủy"
                                            okButtonProps={{ danger: true }}
                                        >
                                            <Button danger icon={<Trash2 size={14} />}>
                                                Bỏ lưu
                                            </Button>
                                        </Popconfirm>
                                    </div>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            ) : (
                <Card className="border-0 shadow-sm">
                    <Empty
                        image={<Heart className="w-16 h-16 text-gray-300 mx-auto" />}
                        description={
                            <div className="text-center">
                                <p className="text-gray-500 mb-2">Bạn chưa lưu công việc nào</p>
                                <p className="text-gray-400 text-sm">
                                    Nhấn vào biểu tượng trái tim để lưu các công việc bạn quan tâm
                                </p>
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
        </div>
    );
}

export default Favourite;
