import { useEffect, useState, useRef, useMemo } from 'react';
import { requestGetJobById } from '../config/jobRequest';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button, Tag, Skeleton, message, Modal, Input } from 'antd';
import {
    MapPin,
    Building2,
    Clock,
    DollarSign,
    Users,
    Calendar,
    Briefcase,
    GraduationCap,
    Globe,
    Mail,
    Phone,
    Eye,
    Heart,
    Share2,
    ArrowLeft,
    CheckCircle,
    Send,
    Upload,
    FileText,
    Edit3,
} from 'lucide-react';
import dayjs from 'dayjs';
import { requestApplyJob } from '../config/applicationRequest';
import { toast } from 'react-toastify';
import { requestCreateFavourite } from '../config/FavouriteRequest';
import { useStore } from '../hooks/useStore';

const { TextArea } = Input;

function DetailJob() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const fileInputRef = useRef(null);

    const { dataUser } = useStore();

    // Form state cho modal ứng tuyển
    const [applyForm, setApplyForm] = useState({
        cvFile: null,
        fullName: '',
        email: '',
        phone: '',
        preferredLocation: '',
        coverLetter: '',
    });
    const [isDragging, setIsDragging] = useState(false);

    const handleFavourite = async () => {
        try {
            const data = {
                jobId: id,
            };
            await requestCreateFavourite(data);
            if (isSaved) {
                message.success('Đã xóa khỏi yêu thích');
                setIsSaved(false);
            } else {
                message.success('Đã thêm vào yêu thích');
                setIsSaved(true);
            }
        } catch (error) {
            setIsSaved(false);

            message.error('Đã xóa khỏi yêu thích');
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const res = await requestGetJobById(id);
                setJob(res.data);

                // Check if job is saved by current user
                if (res.data?.favourite && dataUser?._id) {
                    const isJobSaved = res.data.favourite.some((fav) => fav.userId === dataUser._id);
                    setIsSaved(isJobSaved);
                }
            } catch (error) {
                message.error('Không thể tải thông tin công việc');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, dataUser?._id]);

    const formatSalary = (min, max, negotiable) => {
        if (negotiable) return 'Thương lượng';
        if (min && max) {
            return `${(min / 1000000).toFixed(0)} - ${(max / 1000000).toFixed(0)} triệu`;
        }
        return 'Thỏa thuận';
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

    const handleApply = () => {
        setIsApplyModalOpen(true);
    };

    // Xử lý drag & drop file
    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        validateAndSetFile(file);
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        validateAndSetFile(file);
    };

    const validateAndSetFile = (file) => {
        if (!file) return;

        const allowedTypes = ['.doc', '.docx', '.pdf'];
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        const maxSize = 5 * 1024 * 1024; // 5MB

        if (!allowedTypes.includes(fileExtension)) {
            message.error('Chỉ hỗ trợ định dạng .doc, .docx, .pdf');
            return;
        }

        if (file.size > maxSize) {
            message.error('Kích thước file không được vượt quá 5MB');
            return;
        }

        setApplyForm((prev) => ({ ...prev, cvFile: file }));
    };

    const handleFormChange = (field, value) => {
        setApplyForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmitApplication = async () => {
        // Validate form
        if (!applyForm.cvFile) {
            message.error('Vui lòng chọn CV');
            return;
        }
        if (!applyForm.fullName.trim()) {
            message.error('Vui lòng nhập họ và tên');
            return;
        }
        if (!applyForm.email.trim()) {
            message.error('Vui lòng nhập email');
            return;
        }
        if (!applyForm.phone.trim()) {
            message.error('Vui lòng nhập số điện thoại');
            return;
        }

        const formData = new FormData();
        formData.append('jobId', id);
        formData.append('companyId', company._id);
        formData.append('fullName', applyForm.fullName);
        formData.append('phone', applyForm.phone);
        formData.append('email', applyForm.email);
        formData.append('coverLetter', applyForm.coverLetter);
        formData.append('cvFile', applyForm.cvFile);
        try {
            await requestApplyJob(formData);
            toast.success('Ứng tuyển thành công');
            setIsApplyModalOpen(false);
        } catch (error) {
            toast.error('Ứng tuyển thất bại');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Header />
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <Skeleton active paragraph={{ rows: 20 }} />
                </div>
                <Footer />
            </div>
        );
    }

    if (!job) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Header />
                <div className="max-w-6xl mx-auto px-4 py-20 text-center">
                    <h2 className="text-2xl font-bold text-gray-700">Không tìm thấy công việc</h2>
                    <Button onClick={() => navigate('/jobs')} className="mt-4">
                        Quay lại danh sách
                    </Button>
                </div>
                <Footer />
            </div>
        );
    }

    const company = job.companyId;

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <main className="max-w-6xl mx-auto px-4 py-6">
                {/* Back button */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-600 hover:text-green-600 mb-4 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Quay lại</span>
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Job Header Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <div className="flex gap-4">
                                {/* Company Logo */}
                                <div className="w-20 h-20 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden flex-shrink-0">
                                    {company?.companyLogo ? (
                                        <img
                                            src={`${import.meta.env.VITE_API_URL}/uploads/logo/${company.companyLogo}`}
                                            alt={company.companyName}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Building2 className="w-8 h-8 text-gray-400" />
                                        </div>
                                    )}
                                </div>

                                {/* Job Info */}
                                <div className="flex-1">
                                    <h1 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{job.title}</h1>
                                    <p className="text-green-600 font-medium mb-3">{company?.companyName}</p>

                                    <div className="flex flex-wrap gap-2">
                                        <Tag color="green" className="rounded-full px-3 py-1">
                                            <DollarSign className="w-3 h-3 inline mr-1" />
                                            {formatSalary(job.salaryMin, job.salaryMax, job.salaryNegotiable)}
                                        </Tag>
                                        <Tag className="rounded-full px-3 py-1">
                                            <MapPin className="w-3 h-3 inline mr-1" />
                                            {job.location}
                                        </Tag>
                                        <Tag className="rounded-full px-3 py-1">
                                            <Clock className="w-3 h-3 inline mr-1" />
                                            {getJobTypeLabel(job.type)}
                                        </Tag>
                                    </div>
                                </div>
                            </div>

                            {/* Expired Warning */}
                            {dayjs(job.deadline).isBefore(dayjs()) && (
                                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                                    <Calendar className="w-5 h-5 text-red-500" />
                                    <div>
                                        <p className="font-medium text-red-600">Hết hạn nộp hồ sơ</p>
                                        <p className="text-sm text-red-500">
                                            Công việc này đã hết hạn ứng tuyển vào ngày{' '}
                                            {dayjs(job.deadline).format('DD/MM/YYYY')}
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex gap-3 mt-6 pt-6 border-t border-gray-100">
                                <button
                                    type="primary"
                                    size="large"
                                    onClick={handleApply}
                                    disabled={dayjs(job.deadline).isBefore(dayjs())}
                                    className={`flex-1 border-none rounded-lg h-12 font-medium text-white ${
                                        dayjs(job.deadline).isBefore(dayjs())
                                            ? 'bg-gray-400 cursor-not-allowed'
                                            : 'bg-green-500 hover:bg-green-600'
                                    }`}
                                    icon={<Send className="w-4 h-4" />}
                                >
                                    {dayjs(job.deadline).isBefore(dayjs()) ? 'Đã hết hạn' : 'Ứng tuyển ngay'}
                                </button>
                                <Button
                                    onClick={handleFavourite}
                                    size="large"
                                    className={`rounded-lg h-12 px-4 ${
                                        isSaved ? 'bg-red-50 border-red-300 text-red-500 hover:bg-red-100' : ''
                                    }`}
                                    icon={<Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />}
                                >
                                    {isSaved ? 'Đã lưu' : 'Lưu'}
                                </Button>
                                <Button
                                    size="large"
                                    className="rounded-lg h-12 px-4"
                                    icon={<Share2 className="w-4 h-4" />}
                                >
                                    Chia sẻ
                                </Button>
                            </div>
                        </div>

                        {/* Job Details */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <Briefcase className="w-5 h-5 text-green-600" />
                                Chi tiết công việc
                            </h2>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                <div className="bg-gray-50 rounded-lg p-4 text-center">
                                    <DollarSign className="w-6 h-6 text-green-600 mx-auto mb-2" />
                                    <p className="text-xs text-gray-500">Mức lương</p>
                                    <p className="font-semibold text-gray-800 text-sm">
                                        {formatSalary(job.salaryMin, job.salaryMax, job.salaryNegotiable)}
                                    </p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4 text-center">
                                    <GraduationCap className="w-6 h-6 text-green-600 mx-auto mb-2" />
                                    <p className="text-xs text-gray-500">Kinh nghiệm</p>
                                    <p className="font-semibold text-gray-800 text-sm">
                                        {job.experience ? `${job.experience} năm` : 'Không yêu cầu'}
                                    </p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4 text-center">
                                    <Clock className="w-6 h-6 text-green-600 mx-auto mb-2" />
                                    <p className="text-xs text-gray-500">Hình thức</p>
                                    <p className="font-semibold text-gray-800 text-sm">{getJobTypeLabel(job.type)}</p>
                                </div>
                                <div
                                    className={`rounded-lg p-4 text-center ${
                                        dayjs(job.deadline).isBefore(dayjs()) ? 'bg-red-50' : 'bg-gray-50'
                                    }`}
                                >
                                    <Calendar
                                        className={`w-6 h-6 mx-auto mb-2 ${
                                            dayjs(job.deadline).isBefore(dayjs()) ? 'text-red-500' : 'text-green-600'
                                        }`}
                                    />
                                    <p className="text-xs text-gray-500">Hạn nộp</p>
                                    <p
                                        className={`font-semibold text-sm ${
                                            dayjs(job.deadline).isBefore(dayjs()) ? 'text-red-600' : 'text-gray-800'
                                        }`}
                                    >
                                        {dayjs(job.deadline).isBefore(dayjs())
                                            ? 'Đã hết hạn'
                                            : dayjs(job.deadline).format('DD/MM/YYYY')}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Job Description */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-bold text-gray-800 mb-4">Mô tả công việc</h2>
                            <div
                                className="prose prose-sm max-w-none text-gray-700"
                                dangerouslySetInnerHTML={{ __html: job.description }}
                            />
                        </div>

                        {/* Requirements */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-bold text-gray-800 mb-4">Yêu cầu ứng viên</h2>
                            <div
                                className="prose prose-sm max-w-none text-gray-700"
                                dangerouslySetInnerHTML={{ __html: job.requirements }}
                            />
                        </div>

                        {/* Benefits */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                Quyền lợi
                            </h2>
                            <div
                                className="prose prose-sm max-w-none text-gray-700"
                                dangerouslySetInnerHTML={{ __html: job.benefits }}
                            />
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Company Info Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-4">
                            <h3 className="text-lg font-bold text-gray-800 mb-4">Thông tin công ty</h3>

                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-14 h-14 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden flex-shrink-0">
                                    {company?.companyLogo ? (
                                        <img
                                            src={`${import.meta.env.VITE_API_URL}/uploads/logo/${company.companyLogo}`}
                                            alt={company.companyName}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Building2 className="w-6 h-6 text-gray-400" />
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-800">{company?.companyName}</h4>
                                    {company?.isVerified && (
                                        <Tag color="green" className="mt-1">
                                            Đã xác thực
                                        </Tag>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-3 text-sm">
                                <div className="flex items-start gap-3">
                                    <Users className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <p className="text-gray-500">Quy mô</p>
                                        <p className="text-gray-800">
                                            {company?.companySize || 'Chưa cập nhật'} nhân viên
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <p className="text-gray-500">Địa chỉ</p>
                                        <p className="text-gray-800">{company?.companyAddress || 'Chưa cập nhật'}</p>
                                    </div>
                                </div>

                                {company?.companyEmail && (
                                    <div className="flex items-start gap-3">
                                        <Mail className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                                        <div>
                                            <p className="text-gray-500">Email</p>
                                            <p className="text-gray-800">{company.companyEmail}</p>
                                        </div>
                                    </div>
                                )}

                                {company?.companyPhone && (
                                    <div className="flex items-start gap-3">
                                        <Phone className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                                        <div>
                                            <p className="text-gray-500">Điện thoại</p>
                                            <p className="text-gray-800">{company.companyPhone}</p>
                                        </div>
                                    </div>
                                )}

                                {company?.companyWebsite && (
                                    <div className="flex items-start gap-3">
                                        <Globe className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                                        <div>
                                            <p className="text-gray-500">Website</p>
                                            <a
                                                href={company.companyWebsite}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-green-600 hover:underline"
                                            >
                                                {company.companyWebsite}
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {company?.companyDescription && (
                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <p className="text-sm text-gray-600 line-clamp-4">{company.companyDescription}</p>
                                </div>
                            )}
                        </div>

                        {/* Quick Apply Card */}
                    </div>
                </div>
            </main>

            {/* Apply Modal */}
            <Modal
                title={
                    <div className="flex items-center gap-2">
                        <span>Ứng tuyển</span>
                        <span className="text-green-600">{job.title}</span>
                    </div>
                }
                open={isApplyModalOpen}
                onCancel={() => setIsApplyModalOpen(false)}
                width={640}
                footer={null}
                className="apply-modal"
            >
                <div className="py-4">
                    {/* Upload CV Section */}
                    <div
                        className={`border-2 border-dashed rounded-lg p-6 mb-6 transition-colors ${
                            isDragging
                                ? 'border-green-500 bg-green-50'
                                : applyForm.cvFile
                                ? 'border-green-400 bg-green-50'
                                : 'border-gray-300 bg-gray-50'
                        }`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        <div className="flex items-start gap-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                                        <Upload className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-800">
                                            Tải lên CV từ máy tính, chọn hoặc kéo thả
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Hỗ trợ định dạng .doc, .docx, pdf có kích thước dưới 5MB
                                        </p>
                                    </div>
                                </div>

                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileSelect}
                                    accept=".doc,.docx,.pdf"
                                    className="hidden"
                                />

                                {applyForm.cvFile ? (
                                    <div className="flex items-center gap-3 mt-3 p-3 bg-white rounded-lg border border-green-200">
                                        <FileText className="w-5 h-5 text-green-600" />
                                        <span className="text-sm text-gray-700 flex-1">{applyForm.cvFile.name}</span>
                                        <button
                                            onClick={() => setApplyForm((prev) => ({ ...prev, cvFile: null }))}
                                            className="text-red-500 text-sm hover:underline"
                                        >
                                            Xóa
                                        </button>
                                    </div>
                                ) : (
                                    <Button
                                        onClick={() => fileInputRef.current?.click()}
                                        className="mt-3 border-gray-300"
                                    >
                                        Chọn CV
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Form Fields Section */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-4">
                            <p className="text-gray-600">Vui lòng nhập đầy đủ thông tin chi tiết:</p>
                            <p className="text-sm text-gray-500">(*) Thông tin bắt buộc</p>
                        </div>

                        <div className="space-y-4">
                            {/* Họ và tên */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Họ và tên <span className="text-red-500">*</span>
                                </label>
                                <Input
                                    value={applyForm.fullName}
                                    onChange={(e) => handleFormChange('fullName', e.target.value)}
                                    placeholder="Họ tên hiển thị với NTD"
                                    size="large"
                                    className="rounded-lg"
                                />
                            </div>

                            {/* Email và SĐT */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Email <span className="text-red-500">*</span>
                                    </label>
                                    <Input
                                        value={applyForm.email}
                                        onChange={(e) => handleFormChange('email', e.target.value)}
                                        placeholder="Email hiển thị với NTD"
                                        size="large"
                                        className="rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Số điện thoại <span className="text-red-500">*</span>
                                    </label>
                                    <Input
                                        value={applyForm.phone}
                                        onChange={(e) => handleFormChange('phone', e.target.value)}
                                        placeholder="Số điện thoại hiển thị với NTD"
                                        size="large"
                                        className="rounded-lg"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Cover Letter Section */}
                    <div className="mb-6">
                        <div className="flex items-center gap-2 mb-2">
                            <Edit3 className="w-5 h-5 text-green-600" />
                            <span className="font-medium text-gray-800">Thư giới thiệu:</span>
                        </div>
                        <p className="text-sm text-gray-500 mb-3">
                            Một thư giới thiệu ngắn gọn, chỉn chu sẽ giúp bạn trở nên chuyên nghiệp và gây ấn tượng hơn
                            với nhà tuyển dụng.
                        </p>
                        <div className="relative">
                            <TextArea
                                value={applyForm.coverLetter}
                                onChange={(e) => handleFormChange('coverLetter', e.target.value)}
                                placeholder="Viết giới thiệu ngắn gọn về bản thân (điểm mạnh, điểm yếu) và nêu rõ mong muốn, lý do bạn muốn ứng tuyển cho vị trí này."
                                rows={4}
                                className="rounded-lg pr-10"
                                maxLength={1000}
                            />
                            <Edit3 className="w-5 h-5 text-green-500 absolute right-3 top-3" />
                        </div>
                    </div>

                    {/* Footer Buttons */}
                    <div className="flex gap-3 pt-4 border-t border-gray-100">
                        <Button onClick={() => setIsApplyModalOpen(false)} size="large" className="rounded-lg px-6">
                            Hủy
                        </Button>
                        <button
                            type="primary"
                            onClick={handleSubmitApplication}
                            size="large"
                            className="flex-1 bg-green-500 hover:bg-green-600 border-none rounded-lg h-10 text-white"
                        >
                            Nộp hồ sơ ứng tuyển
                        </button>
                    </div>
                </div>
            </Modal>

            <Footer />
        </div>
    );
}

export default DetailJob;
