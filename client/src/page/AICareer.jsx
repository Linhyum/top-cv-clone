import React, { useState } from 'react';
import { Button, Input, Card, Spin, Tag, Progress, Empty, Tabs, message, Upload } from 'antd';
import { Link } from 'react-router-dom';
import {
    Sparkles,
    Upload as UploadIcon,
    FileText,
    Briefcase,
    MapPin,
    Building2,
    TrendingUp,
    Star,
    ChevronRight,
    Zap,
    Target,
    Award,
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { requestRecommendJobs, requestReviewCV } from '../config/aiRequest';

const { TextArea } = Input;

export default function AICareer() {
    const [cvText, setCvText] = useState('');
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('recommend');

    // Recommend Jobs state
    const [recommendations, setRecommendations] = useState([]);
    const [candidateProfile, setCandidateProfile] = useState(null);

    // Review CV state
    const [cvReview, setCvReview] = useState(null);

    const handleRecommendJobs = async () => {
        if (!cvText.trim() || cvText.length < 50) {
            message.warning('Vui lòng nhập nội dung CV (ít nhất 50 ký tự)');
            return;
        }

        setLoading(true);
        try {
            const res = await requestRecommendJobs(cvText);
            if (res.metadata) {
                setRecommendations(res.metadata.recommendations || []);
                setCandidateProfile(res.metadata.candidateProfile || null);
            }
        } catch (error) {
            message.error(error.response?.data?.message || 'Có lỗi xảy ra');
        } finally {
            setLoading(false);
        }
    };

    const handleReviewCV = async () => {
        if (!cvText.trim() || cvText.length < 50) {
            message.warning('Vui lòng nhập nội dung CV (ít nhất 50 ký tự)');
            return;
        }

        setLoading(true);
        try {
            const res = await requestReviewCV(cvText);
            if (res.metadata) {
                setCvReview(res.metadata);
            }
        } catch (error) {
            message.error(error.response?.data?.message || 'Có lỗi xảy ra');
        } finally {
            setLoading(false);
        }
    };

    const getScoreColor = (score) => {
        if (score >= 80) return '#10b981';
        if (score >= 60) return '#f59e0b';
        return '#ef4444';
    };

    const formatSalary = (min, max) => {
        if (!min && !max) return 'Thỏa thuận';
        if (min && max) return `${min} - ${max} triệu`;
        return `${min || max} triệu`;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
            <Header />

            {/* Hero Section */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white py-16">
                <div className="max-w-6xl mx-auto px-4 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6">
                        <Sparkles size={16} />
                        <span>AI-Powered Career Assistant</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Tìm việc thông minh với AI</h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Chỉ cần paste CV của bạn, AI sẽ phân tích và gợi ý những công việc phù hợp nhất
                    </p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-8 -mt-8">
                {/* Main Content */}
                <div className="grid lg:grid-cols-5 gap-6">
                    {/* Left - Input */}
                    <div className="lg:col-span-2">
                        <Card className="shadow-xl border-0 sticky top-4">
                            <Tabs
                                activeKey={activeTab}
                                onChange={setActiveTab}
                                items={[
                                    {
                                        key: 'recommend',
                                        label: (
                                            <span className="flex items-center gap-2">
                                                <Briefcase size={16} />
                                                Gợi ý việc làm
                                            </span>
                                        ),
                                    },
                                    {
                                        key: 'review',
                                        label: (
                                            <span className="flex items-center gap-2">
                                                <Star size={16} />
                                                Review CV
                                            </span>
                                        ),
                                    },
                                ]}
                            />

                            <div className="mt-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nội dung CV của bạn
                                </label>
                                <TextArea
                                    value={cvText}
                                    onChange={(e) => setCvText(e.target.value)}
                                    placeholder="Paste nội dung CV của bạn vào đây...

Ví dụ:
- Họ tên: Nguyễn Văn A
- Vị trí: Frontend Developer
- Kinh nghiệm: 3 năm làm việc với React, TypeScript
- Kỹ năng: React, Vue, JavaScript, CSS, Git
- Học vấn: Đại học Bách Khoa - CNTT"
                                    rows={12}
                                    className="resize-none"
                                />
                                <p className="text-xs text-gray-400 mt-1">{cvText.length} ký tự (tối thiểu 50)</p>
                            </div>

                            <Button
                                type="primary"
                                size="large"
                                block
                                loading={loading}
                                onClick={activeTab === 'recommend' ? handleRecommendJobs : handleReviewCV}
                                className="mt-4 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 border-none"
                                icon={<Zap size={18} />}
                            >
                                {activeTab === 'recommend' ? 'Gợi ý việc làm' : 'Review CV'}
                            </Button>
                        </Card>
                    </div>

                    {/* Right - Results */}
                    <div className="lg:col-span-3">
                        <Spin spinning={loading}>
                            {activeTab === 'recommend' ? (
                                <div className="space-y-4">
                                    {/* Candidate Profile */}
                                    {candidateProfile && (
                                        <Card className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-0">
                                            <div className="flex items-center gap-2 mb-3">
                                                <Target size={20} />
                                                <h3 className="font-semibold">Phân tích hồ sơ của bạn</h3>
                                            </div>
                                            <div className="grid sm:grid-cols-2 gap-4 text-sm">
                                                <div>
                                                    <p className="text-white/70">Tên:</p>
                                                    <p className="font-medium">{candidateProfile.name || 'N/A'}</p>
                                                </div>
                                                <div>
                                                    <p className="text-white/70">Cấp bậc:</p>
                                                    <p className="font-medium">{candidateProfile.level || 'N/A'}</p>
                                                </div>
                                                <div>
                                                    <p className="text-white/70">Vị trí mong muốn:</p>
                                                    <p className="font-medium">
                                                        {candidateProfile.expectedPosition || 'N/A'}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-white/70">Kinh nghiệm:</p>
                                                    <p className="font-medium">
                                                        {candidateProfile.experience || 'N/A'}
                                                    </p>
                                                </div>
                                            </div>
                                            {candidateProfile.skills?.length > 0 && (
                                                <div className="mt-3">
                                                    <p className="text-white/70 text-sm mb-2">Kỹ năng:</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {candidateProfile.skills.map((skill, i) => (
                                                            <Tag key={i} className="bg-white/20 text-white border-0">
                                                                {skill}
                                                            </Tag>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </Card>
                                    )}

                                    {/* Job Recommendations */}
                                    {recommendations.length > 0 ? (
                                        <>
                                            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                                                <TrendingUp size={20} className="text-green-500" />
                                                Top {recommendations.length} việc làm phù hợp
                                            </h3>
                                            {recommendations.map((rec, index) => (
                                                <Card
                                                    key={rec.jobId || index}
                                                    className="hover:shadow-lg transition-shadow border-l-4"
                                                    style={{ borderLeftColor: getScoreColor(rec.matchScore) }}
                                                >
                                                    <div className="flex items-start gap-4">
                                                        <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                                                            {rec.job?.companyLogo ? (
                                                                <img
                                                                    src={`${
                                                                        import.meta.env.VITE_API_URL
                                                                    }/uploads/logo/${rec.job.companyLogo}`}
                                                                    alt="logo"
                                                                    className="w-full h-full object-contain"
                                                                />
                                                            ) : (
                                                                <Building2 size={24} className="text-gray-400" />
                                                            )}
                                                        </div>

                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex items-start justify-between gap-2">
                                                                <div>
                                                                    <h4 className="font-semibold text-gray-800 line-clamp-2">
                                                                        {rec.job?.title || 'N/A'}
                                                                    </h4>
                                                                    <p className="text-sm text-gray-500">
                                                                        {rec.job?.company || 'N/A'}
                                                                    </p>
                                                                </div>
                                                                <div className="flex-shrink-0 text-center">
                                                                    <Progress
                                                                        type="circle"
                                                                        percent={rec.matchScore}
                                                                        size={50}
                                                                        strokeColor={getScoreColor(rec.matchScore)}
                                                                        format={(p) => (
                                                                            <span className="text-xs font-bold">
                                                                                {p}%
                                                                            </span>
                                                                        )}
                                                                    />
                                                                    <p className="text-[10px] text-gray-400 mt-1">
                                                                        Phù hợp
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-500">
                                                                {rec.job?.location && (
                                                                    <span className="flex items-center gap-1">
                                                                        <MapPin size={12} />
                                                                        {rec.job.location}
                                                                    </span>
                                                                )}
                                                                {(rec.job?.salaryMin || rec.job?.salaryMax) && (
                                                                    <Tag color="green">
                                                                        {formatSalary(
                                                                            rec.job.salaryMin,
                                                                            rec.job.salaryMax,
                                                                        )}
                                                                    </Tag>
                                                                )}
                                                                {rec.job?.experience && <Tag>{rec.job.experience}</Tag>}
                                                            </div>

                                                            <p className="text-sm text-gray-600 mt-2 bg-gray-50 p-2 rounded">
                                                                💡 {rec.reason}
                                                            </p>

                                                            <Link
                                                                to={`/job/${rec.jobId}`}
                                                                className="inline-flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 mt-2"
                                                            >
                                                                Xem chi tiết <ChevronRight size={14} />
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </Card>
                                            ))}
                                        </>
                                    ) : (
                                        <Card className="text-center py-12">
                                            <Empty
                                                image={
                                                    <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto">
                                                        <Briefcase size={32} className="text-indigo-400" />
                                                    </div>
                                                }
                                                description={
                                                    <div>
                                                        <p className="text-gray-600">
                                                            Nhập CV để AI gợi ý việc làm phù hợp
                                                        </p>
                                                        <p className="text-gray-400 text-sm mt-1">
                                                            AI sẽ phân tích kỹ năng và kinh nghiệm của bạn
                                                        </p>
                                                    </div>
                                                }
                                            />
                                        </Card>
                                    )}
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {cvReview ? (
                                        <>
                                            {/* Score Card */}
                                            <Card className="text-center">
                                                <div className="mb-4">
                                                    <Progress
                                                        type="circle"
                                                        percent={cvReview.score}
                                                        size={120}
                                                        strokeColor={getScoreColor(cvReview.score)}
                                                        format={(p) => (
                                                            <div>
                                                                <span className="text-3xl font-bold">{p}</span>
                                                                <span className="text-gray-400">/100</span>
                                                            </div>
                                                        )}
                                                    />
                                                </div>
                                                <h3 className="text-lg font-semibold text-gray-800">Điểm CV của bạn</h3>
                                                <p className="text-gray-500 text-sm mt-1">
                                                    {cvReview.score >= 80
                                                        ? 'CV rất tốt! 🎉'
                                                        : cvReview.score >= 60
                                                        ? 'CV khá tốt, có thể cải thiện thêm.'
                                                        : 'CV cần được cải thiện đáng kể.'}
                                                </p>
                                            </Card>

                                            {/* Summary */}
                                            {cvReview.summary && (
                                                <Card>
                                                    <h3 className="font-semibold text-gray-800 flex items-center gap-2 mb-3">
                                                        <FileText size={18} className="text-indigo-500" />
                                                        Profile Summary gợi ý
                                                    </h3>
                                                    <p className="text-gray-600 italic bg-indigo-50 p-4 rounded-lg">
                                                        "{cvReview.summary}"
                                                    </p>
                                                    <p className="text-xs text-gray-400 mt-2">
                                                        Bạn có thể copy đoạn này vào CV của mình
                                                    </p>
                                                </Card>
                                            )}

                                            {/* Strengths */}
                                            {cvReview.strengths?.length > 0 && (
                                                <Card>
                                                    <h3 className="font-semibold text-gray-800 flex items-center gap-2 mb-3">
                                                        <Award size={18} className="text-green-500" />
                                                        Điểm mạnh
                                                    </h3>
                                                    <ul className="space-y-2">
                                                        {cvReview.strengths.map((s, i) => (
                                                            <li
                                                                key={i}
                                                                className="flex items-start gap-2 text-gray-600"
                                                            >
                                                                <span className="text-green-500">✓</span>
                                                                {s}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </Card>
                                            )}

                                            {/* Improvements */}
                                            {cvReview.improvements?.length > 0 && (
                                                <Card>
                                                    <h3 className="font-semibold text-gray-800 flex items-center gap-2 mb-3">
                                                        <Target size={18} className="text-amber-500" />
                                                        Cần cải thiện
                                                    </h3>
                                                    <ul className="space-y-2">
                                                        {cvReview.improvements.map((imp, i) => (
                                                            <li
                                                                key={i}
                                                                className="flex items-start gap-2 text-gray-600"
                                                            >
                                                                <span className="text-amber-500">•</span>
                                                                {imp}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </Card>
                                            )}
                                        </>
                                    ) : (
                                        <Card className="text-center py-12">
                                            <Empty
                                                image={
                                                    <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mx-auto">
                                                        <Star size={32} className="text-purple-400" />
                                                    </div>
                                                }
                                                description={
                                                    <div>
                                                        <p className="text-gray-600">Nhập CV để AI đánh giá</p>
                                                        <p className="text-gray-400 text-sm mt-1">
                                                            AI sẽ chấm điểm và gợi ý cải thiện CV
                                                        </p>
                                                    </div>
                                                }
                                            />
                                        </Card>
                                    )}
                                </div>
                            )}
                        </Spin>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
