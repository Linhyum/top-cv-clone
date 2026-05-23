import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, Empty, Skeleton, Select, Slider, Button, Input, Pagination, Tag, Avatar } from 'antd';
import { Search, MapPin, DollarSign, Clock, Building2, Filter, X, Zap, Calendar, Briefcase } from 'lucide-react';
import dayjs from 'dayjs';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { searchJobs } from '../config/companyRequest';
import { requestGetAllCategory } from '../config/categoryRequest';
import { requestGetLocations } from '../config/jobRequest';

// Danh sách kinh nghiệm
const EXPERIENCE_OPTIONS = [
    { value: '', label: 'Tất cả kinh nghiệm' },
    { value: '0', label: 'Chưa có kinh nghiệm' },
    { value: '1', label: '1 năm' },
    { value: '2', label: '2 năm' },
    { value: '3', label: '3 năm' },
    { value: '4', label: '4 năm' },
    { value: '5', label: '5 năm trở lên' },
];

// Loại hình công việc
const JOB_TYPES = [
    { value: '', label: 'Tất cả loại hình' },
    { value: 'full-time', label: 'Toàn thời gian' },
    { value: 'part-time', label: 'Bán thời gian' },
    { value: 'internship', label: 'Thực tập' },
    { value: 'contract', label: 'Hợp đồng' },
    { value: 'freelance', label: 'Freelance' },
];

function SearchResult() {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    // State
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, totalPages: 0 });
    const [industries, setIndustries] = useState([]);
    const [locations, setLocations] = useState([]);

    // Filter state
    const [filters, setFilters] = useState({
        keyword: searchParams.get('keyword') || '',
        location: searchParams.get('location') || '',
        type: searchParams.get('type') || '',
        category: searchParams.get('category') || '',
        experience: searchParams.get('experience') || '',
        salaryRange: [
            searchParams.get('salaryMin') ? parseInt(searchParams.get('salaryMin')) / 1000000 : 0,
            searchParams.get('salaryMax') ? parseInt(searchParams.get('salaryMax')) / 1000000 : 100,
        ],
    });

    // Temp search input
    const [searchKeyword, setSearchKeyword] = useState(filters.keyword);

    // Fetch industries and locations
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [industriesRes, locationsRes] = await Promise.all([
                    requestGetAllCategory(),
                    requestGetLocations(),
                ]);
                setIndustries(industriesRes.metadata || []);
                setLocations(locationsRes.data || []);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();
    }, []);

    // Fetch jobs when filters change
    useEffect(() => {
        fetchJobs();
    }, [searchParams]);

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const params = {
                keyword: searchParams.get('keyword') || '',
                location: searchParams.get('location') || '',
                type: searchParams.get('type') || '',
                category: searchParams.get('category') || '',
                experience: searchParams.get('experience') || '',
                page: searchParams.get('page') || 1,
                limit: 12,
            };

            const salaryMin = searchParams.get('salaryMin');
            const salaryMax = searchParams.get('salaryMax');
            if (salaryMin) params.salaryMin = salaryMin;
            if (salaryMax) params.salaryMax = salaryMax;

            const res = await searchJobs(params);
            setJobs(res.data?.jobs || []);
            setPagination(res.data?.pagination || { page: 1, limit: 12, total: 0, totalPages: 0 });
        } catch (error) {
            console.error('Error searching jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        const params = new URLSearchParams(searchParams);
        if (searchKeyword) params.set('keyword', searchKeyword);
        else params.delete('keyword');
        params.set('page', '1');
        setSearchParams(params);
    };

    const handleFilterChange = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
        const params = new URLSearchParams(searchParams);
        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        params.set('page', '1');
        setSearchParams(params);
    };

    const handleSalaryChange = (value) => {
        setFilters((prev) => ({ ...prev, salaryRange: value }));
    };

    const handleSalaryAfterChange = (value) => {
        const params = new URLSearchParams(searchParams);
        if (value[0] > 0) params.set('salaryMin', (value[0] * 1000000).toString());
        else params.delete('salaryMin');
        if (value[1] < 100) params.set('salaryMax', (value[1] * 1000000).toString());
        else params.delete('salaryMax');
        params.set('page', '1');
        setSearchParams(params);
    };

    const handlePageChange = (page) => {
        const params = new URLSearchParams(searchParams);
        params.set('page', page.toString());
        setSearchParams(params);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const clearFilters = () => {
        setFilters({
            keyword: '',
            location: '',
            type: '',
            category: '',
            experience: '',
            salaryRange: [0, 100],
        });
        setSearchKeyword('');
        setSearchParams(new URLSearchParams());
    };

    const formatSalary = (min, max, negotiable) => {
        if (negotiable) return 'Thương lượng';
        if (!min && !max) return 'Thỏa thuận';
        return `${(min / 1000000).toFixed(0)} - ${(max / 1000000).toFixed(0)} triệu`;
    };

    const getJobTypeLabel = (type) => {
        const found = JOB_TYPES.find((t) => t.value === type);
        return found ? found.label : type;
    };

    const activeFiltersCount = [
        filters.type,
        filters.category,
        filters.experience,
        filters.location,
        filters.salaryRange[0] > 0 || filters.salaryRange[1] < 100,
    ].filter(Boolean).length;

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            {/* Search Header */}
            <div className="bg-gradient-to-r from-green-600 to-green-700 py-6">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="bg-white rounded-2xl shadow-lg p-4">
                        <div className="flex gap-3">
                            <div className="flex-1">
                                <Input
                                    size="large"
                                    placeholder="Nhập việc cần tìm kiếm...."
                                    prefix={<Search className="w-5 h-5 text-gray-400" />}
                                    value={searchKeyword}
                                    onChange={(e) => setSearchKeyword(e.target.value)}
                                    onPressEnter={handleSearch}
                                    className="rounded-xl"
                                />
                            </div>
                            <Button
                                type="primary"
                                size="large"
                                onClick={handleSearch}
                                className="bg-green-500 hover:bg-green-600 border-none rounded-xl px-8"
                            >
                                Tìm kiếm
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 py-6">
                <div className="flex gap-6">
                    {/* Filters Sidebar - Luôn hiển thị */}
                    <div className="w-80 flex-shrink-0">
                        <Card className="sticky top-4 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                                    <Filter className="w-5 h-5" />
                                    Bộ lọc tìm kiếm
                                </h3>
                                {activeFiltersCount > 0 && (
                                    <Button
                                        type="link"
                                        size="small"
                                        onClick={clearFilters}
                                        className="text-red-500 p-0"
                                    >
                                        <X className="w-4 h-4 mr-1" />
                                        Xóa lọc
                                    </Button>
                                )}
                            </div>

                            {/* 1. Ngành nghề */}
                            <div className="mb-5">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <Briefcase className="w-4 h-4 inline mr-2" />
                                    Ngành nghề
                                </label>
                                <Select
                                    value={filters.category || undefined}
                                    onChange={(value) => handleFilterChange('category', value)}
                                    className="w-full"
                                    allowClear
                                    placeholder="Chọn ngành nghề"
                                    options={[
                                        { value: '', label: 'Tất cả ngành nghề' },
                                        ...industries.map((ind) => ({
                                            value: ind._id,
                                            label: ind.name,
                                        })),
                                    ]}
                                />
                            </div>

                            {/* 2. Kinh nghiệm */}
                            <div className="mb-5">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <Clock className="w-4 h-4 inline mr-2" />
                                    Kinh nghiệm
                                </label>
                                <Select
                                    value={filters.experience || undefined}
                                    onChange={(value) => handleFilterChange('experience', value)}
                                    className="w-full"
                                    placeholder="Chọn kinh nghiệm"
                                    options={EXPERIENCE_OPTIONS}
                                />
                            </div>

                            {/* 3. Mức lương */}
                            <div className="mb-5">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <DollarSign className="w-4 h-4 inline mr-2" />
                                    Mức lương (triệu VNĐ)
                                </label>
                                <Slider
                                    range
                                    min={0}
                                    max={100}
                                    value={filters.salaryRange}
                                    onChange={handleSalaryChange}
                                    onAfterChange={handleSalaryAfterChange}
                                    marks={{
                                        0: '0',
                                        25: '25',
                                        50: '50',
                                        75: '75',
                                        100: '100+',
                                    }}
                                />
                                <div className="text-center text-sm text-gray-500 mt-1">
                                    {filters.salaryRange[0]} -{' '}
                                    {filters.salaryRange[1] === 100 ? '100+' : filters.salaryRange[1]} triệu
                                </div>
                            </div>

                            {/* 4. Địa điểm */}
                            <div className="mb-5">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <MapPin className="w-4 h-4 inline mr-2" />
                                    Địa điểm
                                </label>
                                <Select
                                    value={filters.location || undefined}
                                    onChange={(value) => handleFilterChange('location', value)}
                                    className="w-full"
                                    showSearch
                                    allowClear
                                    placeholder="Chọn địa điểm"
                                    optionFilterProp="label"
                                    options={[
                                        { value: '', label: 'Tất cả địa điểm' },
                                        ...locations.map((loc) => ({
                                            value: loc,
                                            label: loc,
                                        })),
                                    ]}
                                />
                            </div>

                            {/* 5. Loại hình công việc */}
                            <div className="mb-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <Building2 className="w-4 h-4 inline mr-2" />
                                    Loại hình công việc
                                </label>
                                <Select
                                    value={filters.type || undefined}
                                    onChange={(value) => handleFilterChange('type', value)}
                                    className="w-full"
                                    placeholder="Chọn loại hình"
                                    options={JOB_TYPES}
                                />
                            </div>
                        </Card>
                    </div>

                    {/* Job Results */}
                    <div className="flex-1">
                        {/* Results Header */}
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h1 className="text-xl font-bold text-gray-800">
                                    {searchParams.get('keyword')
                                        ? `Kết quả cho "${searchParams.get('keyword')}"`
                                        : 'Tất cả việc làm'}
                                </h1>
                                <p className="text-gray-500 mt-1">
                                    Tìm thấy <span className="font-semibold text-green-600">{pagination.total}</span>{' '}
                                    việc làm
                                </p>
                            </div>
                            {activeFiltersCount > 0 && (
                                <Tag color="green">{activeFiltersCount} bộ lọc đang áp dụng</Tag>
                            )}
                        </div>

                        {loading ? (
                            <div className="space-y-4">
                                {[1, 2, 3, 4].map((i) => (
                                    <Card key={i} className="shadow-sm">
                                        <Skeleton active avatar paragraph={{ rows: 2 }} />
                                    </Card>
                                ))}
                            </div>
                        ) : jobs.length > 0 ? (
                            <>
                                <div className="space-y-4">
                                    {jobs.map((job) => (
                                        <Card
                                            key={job._id}
                                            className={`shadow-sm border hover:shadow-md transition-all cursor-pointer ${
                                                job.isBoosted
                                                    ? 'border-orange-300 bg-gradient-to-r from-orange-50 to-yellow-50'
                                                    : 'border-gray-100 hover:border-green-300'
                                            }`}
                                            onClick={() => navigate(`/detail/${job._id}`)}
                                        >
                                            <div className="flex gap-4">
                                                <Avatar
                                                    size={64}
                                                    src={
                                                        job.companyId?.companyLogo
                                                            ? `${import.meta.env.VITE_API_URL}/uploads/logo/${
                                                                  job.companyId.companyLogo
                                                              }`
                                                            : null
                                                    }
                                                    className="bg-gray-100 flex-shrink-0"
                                                >
                                                    <Building2 className="w-6 h-6 text-gray-400" />
                                                </Avatar>

                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <h3 className="text-lg font-semibold text-gray-800 hover:text-green-600 line-clamp-1">
                                                                    {job.title}
                                                                </h3>
                                                                {job.isBoosted && (
                                                                    <Tag
                                                                        color="orange"
                                                                        className="flex items-center gap-1"
                                                                    >
                                                                        <Zap className="w-3 h-3" />
                                                                        Hot
                                                                    </Tag>
                                                                )}
                                                            </div>
                                                            <p className="text-gray-600 mt-1 flex items-center gap-2">
                                                                <Building2 className="w-4 h-4" />
                                                                {job.companyId?.companyName || 'Công ty'}
                                                            </p>
                                                        </div>
                                                        <Tag
                                                            color="green"
                                                            className="text-base font-medium whitespace-nowrap"
                                                        >
                                                            {formatSalary(
                                                                job.salaryMin,
                                                                job.salaryMax,
                                                                job.salaryNegotiable,
                                                            )}
                                                        </Tag>
                                                    </div>

                                                    <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-500">
                                                        <span className="flex items-center gap-1">
                                                            <MapPin className="w-4 h-4" />
                                                            {job.location}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Clock className="w-4 h-4" />
                                                            {getJobTypeLabel(job.type)}
                                                        </span>
                                                        {job.experience && (
                                                            <span className="flex items-center gap-1">
                                                                <Briefcase className="w-4 h-4" />
                                                                {job.experience} năm KN
                                                            </span>
                                                        )}
                                                        <span className="flex items-center gap-1">
                                                            <Calendar className="w-4 h-4" />
                                                            Hạn: {dayjs(job.deadline).format('DD/MM/YYYY')}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>

                                {pagination.totalPages > 1 && (
                                    <div className="flex justify-center mt-8">
                                        <Pagination
                                            current={pagination.page}
                                            total={pagination.total}
                                            pageSize={pagination.limit}
                                            onChange={handlePageChange}
                                            showSizeChanger={false}
                                        />
                                    </div>
                                )}
                            </>
                        ) : (
                            <Card className="shadow-sm">
                                <Empty
                                    image={<Search className="w-16 h-16 text-gray-300 mx-auto" />}
                                    description={
                                        <div className="text-center">
                                            <p className="text-gray-500 mb-2">Không tìm thấy việc làm phù hợp</p>
                                            <p className="text-gray-400 text-sm">
                                                Thử thay đổi từ khóa hoặc bộ lọc để tìm kiếm
                                            </p>
                                            <Button type="primary" className="mt-4" onClick={clearFilters}>
                                                Xóa bộ lọc
                                            </Button>
                                        </div>
                                    }
                                />
                            </Card>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default SearchResult;
