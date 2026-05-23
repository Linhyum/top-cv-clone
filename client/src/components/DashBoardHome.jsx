import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Legend,
} from 'recharts';
import { Spin } from 'antd';
import { requestGetDashboardStats } from '../config/jobRequest';
import imageDashboard from '../assets/images/dashboard-item.webp';

function DashBoardHome() {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ jobsLast24h: 0, totalActiveJobs: 0, companiesHiring: 0 });
    const [recentJobs, setRecentJobs] = useState([]);
    const [demandData, setDemandData] = useState([]);
    const [growthData, setGrowthData] = useState([]);

    const today = new Date();
    const dateStr = today.toLocaleDateString('vi-VN');

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                const res = await requestGetDashboardStats();
                if (res.metadata) {
                    setStats(res.metadata.stats);
                    setRecentJobs(res.metadata.recentJobs || []);
                    setDemandData(res.metadata.demandByCategory || []);
                    setGrowthData(res.metadata.growthData || []);
                }
            } catch (error) {
                console.error('Error fetching dashboard stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const formatNumber = (num) => {
        if (num >= 1000) {
            return (num / 1000).toFixed(1).replace('.0', '') + 'k';
        }
        return num?.toLocaleString('vi-VN') || '0';
    };

    return (
        <section className="mt-10">
            <div
                className="
                    rounded-3xl overflow-hidden
                    bg-[linear-gradient(90deg,#004b3a_0%,#00924a_50%,#00b14f_100%)]
                    text-white
                    shadow-xl
                "
            >
                <div className="px-6 pt-5 pb-6 border-b border-white/10 flex items-center justify-between">
                    <h2 className="text-lg md:text-xl font-semibold">
                        Thị trường việc làm hôm nay <span className="text-[#9ff57b] font-bold">{dateStr}</span>
                    </h2>
                    <div className="hidden md:flex items-center gap-2 text-xs text-white/80">
                        <span className="w-2 h-2 rounded-full bg-[#9ff57b]" />
                        <span>Đã cập nhật trong 24h qua</span>
                    </div>
                </div>

                <Spin spinning={loading}>
                    <div className="grid gap-4 px-4 pb-5 pt-4 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,3fr)]">
                        {/* Cột trái: robot + việc làm mới nhất */}
                        <div className="grid gap-4 lg:grid-rows-[auto_minmax(0,1fr)]">
                            {/* Hero robot */}
                            <div
                                className="
                                    relative overflow-hidden rounded-2xl
                                    bg-[radial-gradient(circle_at_top_left,#00ffb3_0%,transparent_55%),
                                        radial-gradient(circle_at_bottom_right,#007a4a_0%,transparent_55%),
                                        linear-gradient(120deg,#005b45,#009b4f)]
                                    flex items-center
                                "
                            >
                                <div className="flex-1 flex items-center justify-center py-6">
                                    <img src={imageDashboard} alt="Dashboard" />
                                </div>
                                <div className="hidden sm:block flex-1 pr-6">
                                    <p className="text-sm text-white/80 mb-2">Việc làm mới nhất hôm nay</p>
                                    <p className="text-xs text-white/70">
                                        Cập nhật liên tục các cơ hội phù hợp với năng lực và mong muốn của bạn.
                                    </p>
                                </div>
                            </div>

                            {/* Việc làm mới nhất */}
                            <div className="rounded-2xl bg-black/10 p-4">
                                <h3 className="text-sm font-semibold mb-3">Việc làm mới nhất</h3>
                                <div className="space-y-3">
                                    {recentJobs.length > 0 ? (
                                        recentJobs.slice(0, 3).map((job) => (
                                            <Link
                                                to={`/job/${job._id}`}
                                                key={job._id}
                                                className="flex items-start gap-3 rounded-xl bg-black/10 p-3 hover:bg-black/15 cursor-pointer transition-colors"
                                            >
                                                <div className="w-10 h-10 rounded-lg overflow-hidden bg-white flex-shrink-0">
                                                    <img
                                                        src={
                                                            job.logo
                                                                ? `${import.meta.env.VITE_API_URL}/uploads/logo/${
                                                                      job.logo
                                                                  }`
                                                                : '/default-company.png'
                                                        }
                                                        alt="logo"
                                                        className="w-full h-full object-contain"
                                                    />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-xs font-semibold leading-snug line-clamp-2 text-white">
                                                        {job.title}
                                                    </p>
                                                    <p className="text-[10px] text-white/70 mt-1">{job.company}</p>
                                                    <p className="text-[10px] text-white/50">{job.location}</p>
                                                </div>
                                            </Link>
                                        ))
                                    ) : (
                                        <div className="text-center text-white/60 text-xs py-4">
                                            Chưa có việc làm mới
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Cột phải: stats + charts */}
                        <div className="flex flex-col gap-4">
                            {/* Stats */}
                            <div className="grid gap-3 md:grid-cols-3">
                                <div className="rounded-2xl bg-black/10 px-4 py-3">
                                    <p className="text-2xl font-semibold">{formatNumber(stats.jobsLast24h)}</p>
                                    <p className="text-[11px] text-white/70 mt-1">Việc làm mới 24h gần nhất</p>
                                </div>
                                <div className="rounded-2xl bg-black/10 px-4 py-3">
                                    <p className="text-2xl font-semibold">{formatNumber(stats.totalActiveJobs)}</p>
                                    <p className="text-[11px] text-white/70 mt-1">Việc làm đang tuyển</p>
                                </div>
                                <div className="rounded-2xl bg-black/10 px-4 py-3">
                                    <p className="text-2xl font-semibold">{formatNumber(stats.companiesHiring)}</p>
                                    <p className="text-[11px] text-white/70 mt-1">Công ty đang tuyển</p>
                                </div>
                            </div>

                            {/* Charts */}
                            <div className="grid gap-4 lg:grid-cols-2 min-h-[260px]">
                                {/* Line chart */}
                                <div className="rounded-2xl bg-black/10 p-4 flex flex-col">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <span className="w-6 h-6 rounded-full bg-[#00ff9d] flex items-center justify-center text-black text-xs">
                                                ↑
                                            </span>
                                            <p className="text-xs font-semibold">Tăng trưởng cơ hội việc làm</p>
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <LineChart
                                                data={growthData}
                                                margin={{ top: 10, right: 10, bottom: 0, left: 0 }}
                                            >
                                                <CartesianGrid
                                                    stroke="#1f2937"
                                                    strokeDasharray="3 3"
                                                    vertical={false}
                                                />
                                                <XAxis dataKey="date" stroke="#9ca3af" tick={{ fontSize: 10 }} />
                                                <YAxis stroke="#9ca3af" tick={{ fontSize: 10 }} />
                                                <Tooltip
                                                    contentStyle={{
                                                        backgroundColor: '#022c22',
                                                        border: '1px solid #10b981',
                                                        borderRadius: 12,
                                                        fontSize: 11,
                                                    }}
                                                    labelStyle={{ color: '#e5e7eb' }}
                                                    formatter={(value) => [value, 'Việc làm']}
                                                />
                                                <Line
                                                    type="monotone"
                                                    dataKey="value"
                                                    stroke="#9ff57b"
                                                    strokeWidth={2}
                                                    dot={false}
                                                    activeDot={{ r: 4 }}
                                                />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                {/* Bar chart */}
                                <div className="rounded-2xl bg-black/10 p-4 flex flex-col">
                                    <div className="flex items-center justify-between mb-3">
                                        <p className="text-xs font-semibold">Nhu cầu tuyển dụng theo</p>
                                        <span className="text-[11px] px-2 py-1 rounded-full bg-black/30 border border-white/10">
                                            Ngành nghề
                                        </span>
                                    </div>
                                    <div className="flex-1">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart
                                                data={demandData}
                                                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                                            >
                                                <CartesianGrid stroke="#1f2937" vertical={false} />
                                                <XAxis
                                                    dataKey="name"
                                                    stroke="#9ca3af"
                                                    tick={{ fontSize: 9 }}
                                                    interval={0}
                                                    height={40}
                                                    tickFormatter={(value) =>
                                                        value.length > 12 ? value.slice(0, 12) + '...' : value
                                                    }
                                                />
                                                <YAxis stroke="#9ca3af" tick={{ fontSize: 10 }} />
                                                <Tooltip
                                                    contentStyle={{
                                                        backgroundColor: '#022c22',
                                                        border: '1px solid #10b981',
                                                        borderRadius: 12,
                                                        fontSize: 11,
                                                    }}
                                                    labelStyle={{ color: '#e5e7eb' }}
                                                />
                                                <Legend
                                                    verticalAlign="top"
                                                    align="left"
                                                    iconType="circle"
                                                    wrapperStyle={{ fontSize: 10, paddingBottom: 8 }}
                                                />
                                                <Bar
                                                    dataKey="value"
                                                    name="Số lượng việc làm"
                                                    radius={[6, 6, 0, 0]}
                                                    fill="#9ff57b"
                                                />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Spin>
            </div>
        </section>
    );
}

export default DashBoardHome;
