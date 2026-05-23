import { useState, useEffect } from 'react';
import {
    Card,
    Button,
    Row,
    Col,
    Modal,
    Radio,
    Input,
    Table,
    Tag,
    message,
    Spin,
    Space,
    Divider,
    Empty,
    Skeleton,
    Alert,
    Tooltip,
    Badge,
} from 'antd';
import {
    Wallet,
    CreditCard,
    TrendingUp,
    History,
    Gift,
    Zap,
    CheckCircle,
    Clock,
    ArrowUpRight,
    ArrowDownRight,
    QrCode,
    Building2,
    Copy,
    Sparkles,
    Crown,
    Rocket,
    RefreshCw,
    XCircle,
    Info,
} from 'lucide-react';
import dayjs from 'dayjs';
import { getWallet, getTransactions, createTopUp, cancelTopUp, getTopUpPackages } from '../../config/companyRequest';
import { createPaymentPackage, getTransaction } from '../../config/packageRequest';
import { useStore } from '../../hooks/useStore';

function WalletPage() {
    // States
    const [topUpModal, setTopUpModal] = useState(false);
    const [paymentInfoModal, setPaymentInfoModal] = useState(false);
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [customAmount, setCustomAmount] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('bank');
    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(false);

    const { dataUser } = useStore();

    // Data states
    const [walletData, setWalletData] = useState({ balance: 0, totalSpent: 0, totalTopUp: 0 });
    const [transactions, setTransactions] = useState([]);
    const [topUpPackages, setTopUpPackages] = useState([]);
    const [paymentInfo, setPaymentInfo] = useState(null);

    // Boost packages (static)
    const boostPackages = [
        { id: '1day', name: 'Gói 1 ngày', duration: '1 ngày', price: 50000 },
        { id: '3days', name: 'Gói 3 ngày', duration: '3 ngày', price: 120000, popular: true },
        { id: '7days', name: 'Gói 7 ngày', duration: '7 ngày', price: 250000 },
        { id: '30days', name: 'Gói 30 ngày', duration: '30 ngày', price: 800000, best: true },
    ];

    // Fetch data on mount
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        const res = await getTransaction();
        setTransactions(res.metadata || []);
        setLoading(false);
    };

    const formatMoney = (amount) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
        }).format(amount);
    };

    const handleTopUp = async () => {
        const amount = selectedAmount || parseInt(customAmount);
        if (!amount || amount < 50000) {
            message.error('Vui lòng chọn hoặc nhập số tiền tối thiểu 50.000đ');
            return;
        }
        setLoading(true);
        try {
            const data = {
                price: amount,
                paymentMethod,
            };
            if (paymentMethod === 'momo') {
                const res = await createPaymentPackage(data);
                window.open(res.metadata.payUrl, '_blank');
            }
            if (paymentMethod === 'vnpay') {
                const res = await createPaymentPackage(data);
                window.open(res.metadata, '_blank');
            }
        } catch (error) {
            console.log(error);
            message.error(error.response?.data?.message || 'Có lỗi xảy ra. Vui lòng thử lại!');
        } finally {
            setLoading(false);
        }
    };

    const handleCancelTopUp = async (transactionId) => {
        try {
            const response = await cancelTopUp(transactionId);
            if (response.success) {
                message.success('Đã hủy yêu cầu nạp tiền');
                fetchData();
            }
        } catch (error) {
            message.error(error.response?.data?.message || 'Không thể hủy giao dịch');
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        message.success('Đã sao chép!');
    };

    const getPackageInfo = (amount) => {
        return topUpPackages.find((p) => p.amount === amount) || { bonus: 0, bonusAmount: 0, total: amount };
    };

    const resetTopUpModal = () => {
        setSelectedAmount(null);
        setCustomAmount('');
        setPaymentMethod('momo');
    };

    const transactionColumns = [
        {
            title: 'Mã GD',
            dataIndex: '_id',
            key: '_id',
            width: 100,
            render: (id) => (
                <Tooltip title={id}>
                    <span className="font-mono text-xs text-gray-500">{id?.slice(-8).toUpperCase()}</span>
                </Tooltip>
            ),
        },
        {
            title: 'Loại',
            dataIndex: 'type',
            key: 'type',
            width: 100,
            render: (type) => (
                <Tag color={type === 'topup' ? 'green' : type === 'boost' ? 'blue' : 'default'}>
                    {type === 'topup' ? '↑ Nạp tiền' : type === 'boost' ? '🚀 Đẩy tin' : type}
                </Tag>
            ),
        },
        {
            title: 'Số tiền',
            dataIndex: 'amount',
            key: 'amount',
            width: 140,
            render: (amount) => (
                <span className={`font-bold ${amount > 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {amount > 0 ? '+' : ''}
                    {formatMoney(Math.abs(amount))}
                </span>
            ),
        },
        {
            title: 'Thời gian',
            dataIndex: 'createdAt',
            key: 'createdAt',
            width: 150,
            render: (date) => <span className="text-gray-500 text-sm">{dayjs(date).format('DD/MM/YYYY HH:mm')}</span>,
        },
    ];

    // Loading state
    if (pageLoading) {
        return (
            <div className="space-y-6">
                <Skeleton active paragraph={{ rows: 1 }} />
                <Row gutter={[16, 16]}>
                    <Col xs={24} md={8}>
                        <Skeleton.Button active block style={{ height: 140 }} />
                    </Col>
                    <Col xs={24} md={8}>
                        <Skeleton.Button active block style={{ height: 140 }} />
                    </Col>
                    <Col xs={24} md={8}>
                        <Skeleton.Button active block style={{ height: 140 }} />
                    </Col>
                </Row>
                <Skeleton active paragraph={{ rows: 6 }} />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <Wallet className="text-blue-500" />
                        Ví & Nạp tiền
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">
                        Quản lý số dư và nạp tiền để đẩy tin tuyển dụng lên TOP
                    </p>
                </div>
                <Button icon={<RefreshCw size={16} />} onClick={fetchData}>
                    Làm mới
                </Button>
            </div>

            {/* Wallet Stats - New Beautiful Design */}
            <Row gutter={[16, 16]}>
                <Col xs={24} lg={10}>
                    <Card
                        className="h-full border-0 overflow-hidden"
                        style={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        }}
                        bodyStyle={{ padding: 0 }}
                    >
                        <div className="p-6 text-white relative">
                            {/* Decorative elements */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

                            <div className="relative z-10">
                                <div className="flex items-center gap-2 mb-2">
                                    <Wallet size={20} />
                                    <span className="text-white/80 text-sm font-medium">Số dư khả dụng</span>
                                </div>
                                <p className="text-4xl font-bold mb-6">{formatMoney(dataUser.balance)}</p>

                                <Button
                                    type="primary"
                                    size="large"
                                    icon={<CreditCard size={18} />}
                                    onClick={() => {
                                        resetTopUpModal();
                                        setTopUpModal(true);
                                    }}
                                    className="bg-white text-purple-600 border-0 hover:bg-white/90 font-semibold shadow-lg"
                                >
                                    Nạp tiền ngay
                                </Button>
                            </div>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} lg={14}>
                    <Row gutter={[16, 16]} className="h-full">
                        <Col xs={24}>
                            <Card className="h-full shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex items-start gap-3">
                                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                                        <ArrowUpRight className="text-green-600" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-gray-500 text-sm">Tổng đã nạp</p>
                                        <p className="text-2xl font-bold text-green-600">
                                            {formatMoney(
                                                transactions.reduce(
                                                    (total, transaction) => total + transaction.amount,
                                                    0,
                                                ),
                                            )}
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                    </Row>
                </Col>
            </Row>

            {/* Transaction History */}
            <Card
                title={
                    <div className="flex items-center gap-2">
                        <History className="text-gray-500" />
                        <span className="text-lg">Lịch sử giao dịch</span>
                    </div>
                }
                className="shadow-sm border border-gray-100"
            >
                {transactions.length > 0 ? (
                    <Table
                        columns={transactionColumns}
                        dataSource={transactions}
                        rowKey="_id"
                        pagination={{ pageSize: 10 }}
                    />
                ) : (
                    <Empty description="Chưa có giao dịch nào" image={Empty.PRESENTED_IMAGE_SIMPLE} />
                )}
            </Card>

            {/* Top Up Modal - New Beautiful Design */}
            <Modal
                title={null}
                open={topUpModal}
                onCancel={() => setTopUpModal(false)}
                footer={null}
                width={680}
                centered
            >
                <div className="py-2">
                    {/* Header */}
                    <div className="text-center mb-6">
                        <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                            <CreditCard className="text-white" size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800">Nạp tiền vào ví</h2>
                        <p className="text-gray-500">Chọn mệnh giá và phương thức thanh toán</p>
                    </div>
                    {/* Amount Selection - Grid */}
                    <div className="mb-6">
                        <Row gutter={[12, 12]}>
                            {topUpPackages.map((pkg) => (
                                <Col xs={12} sm={8} key={pkg.amount}>
                                    <Card
                                        className={`cursor-pointer text-center transition-all hover:shadow-md ${
                                            selectedAmount === pkg.amount
                                                ? 'border-2 border-blue-500 bg-blue-50 shadow-md'
                                                : 'border border-gray-200 hover:border-blue-300'
                                        }`}
                                        bodyStyle={{ padding: 16 }}
                                        onClick={() => {
                                            setSelectedAmount(pkg.amount);
                                            setCustomAmount('');
                                        }}
                                    >
                                        <p className="font-bold text-lg text-gray-800">{formatMoney(pkg.amount)}</p>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </div>

                    {/* Custom Amount */}
                    <div className="mb-6">
                        <p className="font-semibold text-gray-700 mb-2">nhập số tiền:</p>
                        <Input
                            size="large"
                            placeholder="Nhập số tiền (tối thiểu 50.000đ)"
                            value={customAmount ? parseInt(customAmount).toLocaleString() : ''}
                            onChange={(e) => {
                                setCustomAmount(e.target.value.replace(/\D/g, ''));
                                setSelectedAmount(null);
                            }}
                            suffix={<span className="text-gray-400">VNĐ</span>}
                            className="text-lg"
                        />
                    </div>

                    <Divider className="my-4" />

                    {/* Payment Method */}
                    <div className="mb-6">
                        <p className="font-semibold text-gray-700 mb-3">Phương thức thanh toán:</p>
                        <Radio.Group
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-full"
                        >
                            <Row gutter={[12, 12]}>
                                <Col xs={24} md={8}>
                                    <Radio.Button
                                        value="momo"
                                        className={`w-full h-auto p-4 flex flex-col items-center justify-center text-center rounded-xl ${
                                            paymentMethod === 'momo' ? 'border-pink-500 bg-pink-50' : ''
                                        }`}
                                        style={{ height: 'auto' }}
                                    >
                                        <div className="rounded-lg flex items-center justify-center mb-2">
                                            <img
                                                src="https://cdn.haitrieu.com/wp-content/uploads/2022/10/Logo-MoMo-Square.png"
                                                alt=""
                                                className="w-10 h-10 mx-auto"
                                            />
                                        </div>
                                        <span className="font-medium block">MoMo</span>
                                    </Radio.Button>
                                </Col>
                                <Col xs={24} md={8}>
                                    <Radio.Button
                                        value="vnpay"
                                        className={`w-full h-auto p-4 flex flex-col items-center justify-center text-center rounded-xl ${
                                            paymentMethod === 'vnpay' ? 'border-pink-500 bg-pink-50' : ''
                                        }`}
                                        style={{ height: 'auto' }}
                                    >
                                        <div className="rounded-lg flex items-center justify-center mb-2">
                                            <img
                                                src="https://vnpay.vn/s1/statics.vnpay.vn/2023/9/06ncktiwd6dc1694418196384.png"
                                                alt=""
                                                className="w-10 h-10 mx-auto"
                                            />
                                        </div>
                                        <span className="font-medium block">VNPay</span>
                                    </Radio.Button>
                                </Col>
                            </Row>
                        </Radio.Group>
                    </div>

                    {/* Summary */}
                    {(selectedAmount || customAmount) && (
                        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 mb-6">
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-semibold text-gray-700">Số tiền nạp vào ví:</span>
                                <span className="text-2xl font-bold text-blue-600">
                                    {formatMoney(selectedAmount || parseInt(customAmount) || 0)}
                                </span>
                            </div>
                        </Card>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end gap-3">
                        <Button size="large" onClick={() => setTopUpModal(false)}>
                            Hủy
                        </Button>
                        <Button
                            type="primary"
                            size="large"
                            loading={loading}
                            onClick={handleTopUp}
                            disabled={!selectedAmount && !customAmount}
                            icon={<CreditCard size={18} />}
                        >
                            Tiếp tục thanh toán
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* Payment Info Modal */}
            <Modal
                title={null}
                open={paymentInfoModal}
                onCancel={() => {
                    setPaymentInfoModal(false);
                    resetTopUpModal();
                }}
                footer={null}
                width={500}
                centered
            >
                {paymentInfo && (
                    <div className="py-4 text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                            <CheckCircle className="text-green-500" size={36} />
                        </div>
                        <h2 className="text-xl font-bold text-gray-800 mb-2">Tạo yêu cầu thành công!</h2>
                        <p className="text-gray-500 mb-6">Vui lòng chuyển khoản theo thông tin bên dưới</p>

                        <Alert
                            message="Thông tin chuyển khoản"
                            description={
                                <div className="text-left space-y-3 mt-3">
                                    {paymentInfo.paymentInfo?.bankName && (
                                        <>
                                            <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                                <span className="text-gray-600">Ngân hàng:</span>
                                                <span className="font-semibold">
                                                    {paymentInfo.paymentInfo.bankName}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                                <span className="text-gray-600">Số tài khoản:</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-mono font-bold">
                                                        {paymentInfo.paymentInfo.accountNumber}
                                                    </span>
                                                    <Button
                                                        type="text"
                                                        size="small"
                                                        icon={<Copy size={14} />}
                                                        onClick={() =>
                                                            copyToClipboard(paymentInfo.paymentInfo.accountNumber)
                                                        }
                                                    />
                                                </div>
                                            </div>
                                            <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                                <span className="text-gray-600">Chủ tài khoản:</span>
                                                <span className="font-semibold">
                                                    {paymentInfo.paymentInfo.accountName}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center p-2 bg-blue-50 rounded border border-blue-200">
                                                <span className="text-gray-600">Nội dung CK:</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-mono font-bold text-blue-600">
                                                        {paymentInfo.paymentInfo.content}
                                                    </span>
                                                    <Button
                                                        type="text"
                                                        size="small"
                                                        icon={<Copy size={14} />}
                                                        onClick={() => copyToClipboard(paymentInfo.paymentInfo.content)}
                                                    />
                                                </div>
                                            </div>
                                            <div className="flex justify-between items-center p-2 bg-green-50 rounded border border-green-200">
                                                <span className="text-gray-600">Số tiền:</span>
                                                <span className="font-bold text-green-600 text-lg">
                                                    {formatMoney(paymentInfo.paymentInfo.amount)}
                                                </span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            }
                            type="info"
                            showIcon
                            icon={<Info size={20} />}
                        />

                        <div className="mt-6">
                            <Button
                                type="primary"
                                size="large"
                                block
                                onClick={() => {
                                    setPaymentInfoModal(false);
                                    resetTopUpModal();
                                }}
                            >
                                Đã hiểu, đóng
                            </Button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}

export default WalletPage;
