import { Form, Input, Button, DatePicker, Select, Tag, message, Card, Divider } from 'antd';
import { 
    User, Mail, Phone, MapPin, Camera, Briefcase, GraduationCap, 
    Award, Plus, Trash2, Target, 
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../../hooks/useStore';
import dayjs from 'dayjs';
import { requestUpdateUser } from '../../config/userRequest';

const { TextArea } = Input;

function Profile() {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [skills, setSkills] = useState([]);
    const [inputSkill, setInputSkill] = useState('');

    const { dataUser } = useStore();

    // Initialize form data when dataUser changes
    useEffect(() => {
        if (dataUser) {
            // Set skills from dataUser
            if (dataUser.skills && Array.isArray(dataUser.skills)) {
                setSkills(dataUser.skills);
            }

            // Set form fields with proper date conversion
            form.setFieldsValue({
                fullName: dataUser.fullName || '',
                email: dataUser.email || '',
                phone: dataUser.phone || '',
                gender: dataUser.gender,
                address: dataUser.address || '',
                birthday: dataUser.birthday ? dayjs(dataUser.birthday) : null,
                headline: dataUser.headline || '',
                summary: dataUser.summary || '',
                experience: dataUser.experience?.map(exp => ({
                    ...exp,
                    startDate: exp.startDate ? dayjs(exp.startDate) : null,
                    endDate: exp.endDate ? dayjs(exp.endDate) : null,
                })) || [],
                education: dataUser.education?.map(edu => ({
                    ...edu,
                    startDate: edu.startDate ? dayjs(edu.startDate) : null,
                    endDate: edu.endDate ? dayjs(edu.endDate) : null,
                })) || [],
            });
        }
    }, [dataUser, form])

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const formData = {
                ...values,
                skills: skills,
                experience: values.experience?.map(exp => ({
                    ...exp,
                    startDate: exp.startDate?.toDate(),
                    endDate: exp.endDate?.toDate(),
                })),
                education: values.education?.map(edu => ({
                    ...edu,
                    startDate: edu.startDate?.toDate(),
                    endDate: edu.endDate?.toDate(),
                })),
            };
            await requestUpdateUser(formData)
            message.success('Cập nhật thông tin thành công!');
            setIsEditing(false);
        } catch (error) {
            message.error('Có lỗi xảy ra!');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancel = () => {
        form.resetFields();
        setIsEditing(false);
        // Re-initialize form with original data
        if (dataUser) {
            if (dataUser.skills && Array.isArray(dataUser.skills)) {
                setSkills(dataUser.skills);
            }
            form.setFieldsValue({
                fullName: dataUser.fullName || '',
                email: dataUser.email || '',
                phone: dataUser.phone || '',
                gender: dataUser.gender,
                address: dataUser.address || '',
                birthday: dataUser.birthday ? dayjs(dataUser.birthday) : null,
                headline: dataUser.headline || '',
                summary: dataUser.summary || '',
                experience: dataUser.experience?.map(exp => ({
                    ...exp,
                    startDate: exp.startDate ? dayjs(exp.startDate) : null,
                    endDate: exp.endDate ? dayjs(exp.endDate) : null,
                })) || [],
                education: dataUser.education?.map(edu => ({
                    ...edu,
                    startDate: edu.startDate ? dayjs(edu.startDate) : null,
                    endDate: edu.endDate ? dayjs(edu.endDate) : null,
                })) || [],
            });
        }
    };

    const handleAddSkill = () => {
        if (inputSkill && !skills.includes(inputSkill)) {
            setSkills([...skills, inputSkill]);
            setInputSkill('');
        }
    };

    const handleRemoveSkill = (skillToRemove) => {
        setSkills(skills.filter(skill => skill !== skillToRemove));
    };

    return (
        <div className="space-y-6 pb-8">
            {/* Page title */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Hồ sơ ứng viên</h1>
                    <p className="text-sm text-gray-500 mt-1">Quản lý thông tin hồ sơ nghề nghiệp của bạn</p>
                </div>
                {!isEditing && (
                    <Button
                        type="primary"
                        size="large"
                        onClick={handleEdit}
                        className="bg-green-500 hover:bg-green-600 border-none px-8 rounded-lg"
                    >
                        Chỉnh sửa
                    </Button>
                )}
            </div>

            {/* Profile card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Cover + Avatar */}
                <div className="relative h-32 bg-gradient-to-r from-green-400 via-emerald-500 to-green-600">
                    <div className="absolute -bottom-12 left-6">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full border-4 border-white bg-white shadow-lg overflow-hidden flex items-center justify-center">
                                <User className="w-12 h-12 text-gray-400" />
                            </div>
                            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center shadow-md hover:bg-green-600 transition-all hover:scale-110">
                                <Camera className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="pt-16 px-6 pb-6">
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                    >
                        {/* Basic Information Section */}
                        <div className="mb-8">
                            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <User className="w-5 h-5 text-green-600" />
                                Thông tin cơ bản
                            </h2>
                            <div className="grid gap-4 md:grid-cols-2">
                                {/* Họ và tên */}
                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Họ và tên</span>}
                                    name="fullName"
                                    rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}
                                >
                                    <Input
                                        size="large"
                                        placeholder="Nhập họ và tên"
                                        prefix={<User className="w-4 h-4 text-gray-400" />}
                                        className="rounded-lg"
                                        disabled={!isEditing}
                                    />
                                </Form.Item>

                                {/* Email */}
                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Email</span>}
                                    name="email"
                                    rules={[
                                        { required: true, message: 'Vui lòng nhập email!' },
                                        { type: 'email', message: 'Email không hợp lệ!' },
                                    ]}
                                >
                                    <Input
                                        size="large"
                                        placeholder="Nhập email"
                                        prefix={<Mail className="w-4 h-4 text-gray-400" />}
                                        className="rounded-lg"
                                        disabled={!isEditing}
                                    />
                                </Form.Item>

                                {/* Số điện thoại */}
                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Số điện thoại</span>}
                                    name="phone"
                                >
                                    <Input
                                        size="large"
                                        placeholder="Nhập số điện thoại"
                                        prefix={<Phone className="w-4 h-4 text-gray-400" />}
                                        className="rounded-lg"
                                        disabled={!isEditing}
                                    />
                                </Form.Item>

                                {/* Giới tính */}
                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Giới tính</span>}
                                    name="gender"
                                >
                                    <Select
                                        size="large"
                                        placeholder="Chọn giới tính"
                                        className="rounded-lg"
                                        disabled={!isEditing}
                                        options={[
                                            { value: 'male', label: 'Nam' },
                                            { value: 'female', label: 'Nữ' },
                                            { value: 'other', label: 'Khác' },
                                        ]}
                                    />
                                </Form.Item>

                                {/* Ngày sinh */}
                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Ngày sinh</span>}
                                    name="birthday"
                                >
                                    <DatePicker
                                        size="large"
                                        placeholder="Chọn ngày sinh"
                                        className="w-full rounded-lg"
                                        format="DD/MM/YYYY"
                                        disabled={!isEditing}
                                    />
                                </Form.Item>

                                {/* Địa chỉ */}
                                <Form.Item
                                    label={<span className="font-medium text-gray-700">Địa chỉ</span>}
                                    name="address"
                                >
                                    <Input
                                        size="large"
                                        placeholder="Nhập địa chỉ"
                                        prefix={<MapPin className="w-4 h-4 text-gray-400" />}
                                        className="rounded-lg"
                                        disabled={!isEditing}
                                    />
                                </Form.Item>
                            </div>
                        </div>

                        <Divider />

                        {/* Professional Profile Section */}
                        <div className="mb-8">
                            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <Target className="w-5 h-5 text-green-600" />
                                Thông tin nghề nghiệp
                            </h2>
                            
                            {/* Headline */}
                            <Form.Item
                                label={<span className="font-medium text-gray-700">Tiêu đề chuyên môn</span>}
                                name="headline"
                                className="mb-4"
                            >
                                <Input
                                    size="large"
                                    placeholder="VD: Senior Frontend Developer | React & TypeScript Expert"
                                    prefix={<Briefcase className="w-4 h-4 text-gray-400" />}
                                    className="rounded-lg"
                                    disabled={!isEditing}
                                />
                            </Form.Item>

                            {/* Summary */}
                            <Form.Item
                                label={<span className="font-medium text-gray-700">Giới thiệu bản thân</span>}
                                name="summary"
                            >
                                <TextArea
                                    rows={4}
                                    placeholder="Mô tả ngắn gọn về bản thân, kinh nghiệm và mục tiêu nghề nghiệp của bạn..."
                                    className="rounded-lg"
                                    disabled={!isEditing}
                                />
                            </Form.Item>
                        </div>

                        <Divider />

                        {/* Skills Section */}
                        <div className="mb-8">
                            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <Award className="w-5 h-5 text-green-600" />
                                Kỹ năng
                            </h2>
                            
                            <div className="space-y-3">
                                {isEditing && (
                                    <div className="flex gap-2">
                                        <Input
                                            size="large"
                                            placeholder="Nhập kỹ năng (VD: React, Node.js, Python...)"
                                            value={inputSkill}
                                            onChange={(e) => setInputSkill(e.target.value)}
                                            onPressEnter={handleAddSkill}
                                            className="rounded-lg"
                                        />
                                        <Button
                                            type="primary"
                                            size="large"
                                            onClick={handleAddSkill}
                                            className="bg-green-500 hover:bg-green-600 border-none rounded-lg"
                                            icon={<Plus className="w-4 h-4" />}
                                        >
                                            Thêm
                                        </Button>
                                    </div>
                                )}
                                
                                {skills.length > 0 && (
                                    <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
                                        {skills.map((skill, index) => (
                                            <Tag
                                                key={index}
                                                closable={isEditing}
                                                onClose={() => handleRemoveSkill(skill)}
                                                className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-700 border-green-300"
                                            >
                                                {skill}
                                            </Tag>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <Divider />

                        {/* Experience Section */}
                        <div className="mb-8">
                            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <Briefcase className="w-5 h-5 text-green-600" />
                                Kinh nghiệm làm việc
                            </h2>
                            
                            <Form.List name="experience">
                                {(fields, { add, remove }) => (
                                    <>
                                        {fields.map(({ key, name, ...restField }) => (
                                            <Card 
                                                key={key} 
                                                className="mb-4 shadow-sm border-gray-200 rounded-xl"
                                                extra={
                                                    isEditing && (
                                                        <Button
                                                            type="text"
                                                            danger
                                                            onClick={() => remove(name)}
                                                            icon={<Trash2 className="w-4 h-4" />}
                                                        />
                                                    )
                                                }
                                            >
                                                <div className="grid gap-4 md:grid-cols-2">
                                                    <Form.Item
                                                        {...restField}
                                                        label={<span className="font-medium text-gray-700">Công ty</span>}
                                                        name={[name, 'company']}
                                                    >
                                                        <Input placeholder="Tên công ty" className="rounded-lg" disabled={!isEditing} />
                                                    </Form.Item>

                                                    <Form.Item
                                                        {...restField}
                                                        label={<span className="font-medium text-gray-700">Vị trí</span>}
                                                        name={[name, 'position']}
                                                    >
                                                        <Input placeholder="Chức vụ" className="rounded-lg" disabled={!isEditing} />
                                                    </Form.Item>

                                                    <Form.Item
                                                        {...restField}
                                                        label={<span className="font-medium text-gray-700">Ngày bắt đầu</span>}
                                                        name={[name, 'startDate']}
                                                    >
                                                        <DatePicker 
                                                            className="w-full rounded-lg" 
                                                            format="MM/YYYY"
                                                            picker="month"
                                                            disabled={!isEditing}
                                                        />
                                                    </Form.Item>

                                                    <Form.Item
                                                        {...restField}
                                                        label={<span className="font-medium text-gray-700">Ngày kết thúc</span>}
                                                        name={[name, 'endDate']}
                                                    >
                                                        <DatePicker 
                                                            className="w-full rounded-lg" 
                                                            format="MM/YYYY"
                                                            picker="month"
                                                            placeholder="Hiện tại"
                                                            disabled={!isEditing}
                                                        />
                                                    </Form.Item>

                                                    <Form.Item
                                                        {...restField}
                                                        label={<span className="font-medium text-gray-700">Mô tả công việc</span>}
                                                        name={[name, 'description']}
                                                        className="md:col-span-2"
                                                    >
                                                        <TextArea 
                                                            rows={3} 
                                                            placeholder="Mô tả chi tiết về công việc và thành tích..."
                                                            className="rounded-lg"
                                                            disabled={!isEditing}
                                                        />
                                                    </Form.Item>
                                                </div>
                                            </Card>
                                        ))}
                                        
                                        {isEditing && (
                                            <Button
                                                type="dashed"
                                                onClick={() => add()}
                                                block
                                                size="large"
                                                icon={<Plus className="w-4 h-4" />}
                                                className="rounded-lg border-green-300 text-green-600 hover:border-green-500 hover:text-green-700"
                                            >
                                                Thêm kinh nghiệm
                                            </Button>
                                        )}
                                    </>
                                )}
                            </Form.List>
                        </div>

                        <Divider />

                        {/* Education Section */}
                        <div className="mb-8">
                            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <GraduationCap className="w-5 h-5 text-green-600" />
                                Học vấn
                            </h2>
                            
                            <Form.List name="education">
                                {(fields, { add, remove }) => (
                                    <>
                                        {fields.map(({ key, name, ...restField }) => (
                                            <Card 
                                                key={key} 
                                                className="mb-4 shadow-sm border-gray-200 rounded-xl"
                                                extra={
                                                    isEditing && (
                                                        <Button
                                                            type="text"
                                                            danger
                                                            onClick={() => remove(name)}
                                                            icon={<Trash2 className="w-4 h-4" />}
                                                        />
                                                    )
                                                }
                                            >
                                                <div className="grid gap-4 md:grid-cols-2">
                                                    <Form.Item
                                                        {...restField}
                                                        label={<span className="font-medium text-gray-700">Trường</span>}
                                                        name={[name, 'school']}
                                                    >
                                                        <Input placeholder="Tên trường" className="rounded-lg" disabled={!isEditing} />
                                                    </Form.Item>

                                                    <Form.Item
                                                        {...restField}
                                                        label={<span className="font-medium text-gray-700">Bằng cấp</span>}
                                                        name={[name, 'degree']}
                                                    >
                                                        <Input placeholder="VD: Cử nhân, Thạc sĩ..." className="rounded-lg" disabled={!isEditing} />
                                                    </Form.Item>

                                                    <Form.Item
                                                        {...restField}
                                                        label={<span className="font-medium text-gray-700">Chuyên ngành</span>}
                                                        name={[name, 'major']}
                                                        className="md:col-span-2"
                                                    >
                                                        <Input placeholder="Chuyên ngành học" className="rounded-lg" disabled={!isEditing} />
                                                    </Form.Item>

                                                    <Form.Item
                                                        {...restField}
                                                        label={<span className="font-medium text-gray-700">Ngày bắt đầu</span>}
                                                        name={[name, 'startDate']}
                                                    >
                                                        <DatePicker 
                                                            className="w-full rounded-lg" 
                                                            format="MM/YYYY"
                                                            picker="month"
                                                            disabled={!isEditing}
                                                        />
                                                    </Form.Item>

                                                    <Form.Item
                                                        {...restField}
                                                        label={<span className="font-medium text-gray-700">Ngày kết thúc</span>}
                                                        name={[name, 'endDate']}
                                                    >
                                                        <DatePicker 
                                                            className="w-full rounded-lg" 
                                                            format="MM/YYYY"
                                                            picker="month"
                                                            placeholder="Dự kiến tốt nghiệp"
                                                            disabled={!isEditing}
                                                        />
                                                    </Form.Item>
                                                </div>
                                            </Card>
                                        ))}
                                        
                                        {isEditing && (
                                            <Button
                                                type="dashed"
                                                onClick={() => add()}
                                                block
                                                size="large"
                                                icon={<Plus className="w-4 h-4" />}
                                                className="rounded-lg border-green-300 text-green-600 hover:border-green-500 hover:text-green-700"
                                            >
                                                Thêm học vấn
                                            </Button>
                                        )}
                                    </>
                                )}
                            </Form.List>
                        </div>

                        {/* Submit button */}
                        {isEditing && (
                            <div className="mt-8 flex justify-end gap-3">
                                <Button
                                    size="large"
                                    className="px-8 rounded-lg"
                                    onClick={handleCancel}
                                >
                                    Hủy bỏ
                                </Button>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    size="large"
                                    loading={loading}
                                    className="bg-green-500 hover:bg-green-600 border-none px-8 rounded-lg shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-300 transition-all"
                                >
                                    Lưu thay đổi
                                </Button>
                            </div>
                        )}
                    </Form>
                </div>
            </div>
        </div>
    );
}

export default Profile;
