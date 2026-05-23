const Company = require('../models/company.model');
const Job = require('../models/job.model');
const JobApplication = require('../models/jobApplication.model');
const { BadRequestError, NotFoundError } = require('../core/error.response');
const { OK } = require('../core/success.response');

const fs = require('fs/promises');
const SendMailCompanyVerified = require('../mail/mailSuccess');
const SendMailCompanyRejected = require('../mail/mailReject');

const { Wallet } = require('../models/wallet.model');

class CompanyController {
    // Get company profile by logged-in user
    async getMyCompany(req, res) {
        const { id: userId } = req.user;

        let company = await Company.findOne({ userId });

        if (!company) {
            // Auto-create company profile for employer
            company = await Company.create({
                userId,
                companyName: 'Công ty của tôi',
            });

            // Also create wallet
            await Wallet.create({ companyId: company._id });
        }

        res.status(200).json({
            success: true,
            data: company,
        });
    }

    async createCompany(req, res) {
        const { id: userId } = req.user;
        const logo = req.file;

        const findCompany = await Company.findOne({ userId });
        if (findCompany && findCompany.status === 'pending') {
            await fs.unlink(logo.path);
            throw new BadRequestError('Yêu cầu của bạn đang chờ xử lý');
        }

        const { address, companyName, companySize, description, email, industry, phone, website, foundedYear } =
            req.body;

        const data = await Company.create({
            companyPhone: phone,
            companyEmail: email,
            companyName,
            companyLogo: logo.filename,
            companyAddress: address,
            companyDescription: description,
            industry,
            companySize,
            userId,
            companyWebsite: website,
            foundedYear,
        });

        return new OK({
            message: 'Tạo công ty thành công',
            metadata: data,
        }).send(res);
    }

    // Get company by ID (public)
    async getCompanyById(req, res) {
        const { id } = req.params;

        const company = await Company.findById(id).select('-__v');

        if (!company) {
            throw new NotFoundError('Không tìm thấy công ty');
        }

        res.status(200).json({
            success: true,
            data: company,
        });
    }

    // Update company profile
    async updateCompany(req, res) {
        const { id: userId } = req.user;

        const company = await Company.findOne({ userId });

        if (!company) {
            throw new NotFoundError('Không tìm thấy thông tin công ty');
        }

        const allowedFields = [
            'companyName',
            'companyEmail',
            'companyPhone',
            'companyLogo',
            'companyCover',
            'companyWebsite',
            'companyAddress',
            'companyDescription',
            'industry',
            'companySize',
            'foundedYear',
            'socialLinks',
        ];

        const updateData = {};
        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        const updatedCompany = await Company.findByIdAndUpdate(
            company._id,
            { $set: updateData },
            { new: true, runValidators: true },
        );

        res.status(200).json({
            success: true,
            message: 'Cập nhật thông tin công ty thành công',
            data: updatedCompany,
        });
    }

    // Upload company logo
    async uploadLogo(req, res) {
        const { id: userId } = req.user;
        const { logo } = req.body; // Base64 or URL

        if (!logo) {
            throw new BadRequestError('Vui lòng cung cấp ảnh logo');
        }

        const company = await Company.findOneAndUpdate({ userId }, { companyLogo: logo }, { new: true });

        if (!company) {
            throw new NotFoundError('Không tìm thấy thông tin công ty');
        }

        res.status(200).json({
            success: true,
            message: 'Cập nhật logo thành công',
            data: { logo: company.companyLogo },
        });
    }

    // Upload company cover
    async uploadCover(req, res) {
        const { id: userId } = req.user;
        const { cover } = req.body; // Base64 or URL

        if (!cover) {
            throw new BadRequestError('Vui lòng cung cấp ảnh bìa');
        }

        const company = await Company.findOneAndUpdate({ userId }, { companyCover: cover }, { new: true });

        if (!company) {
            throw new NotFoundError('Không tìm thấy thông tin công ty');
        }

        res.status(200).json({
            success: true,
            message: 'Cập nhật ảnh bìa thành công',
            data: { cover: company.companyCover },
        });
    }

    // Get company dashboard stats
    async getDashboardStats(req, res) {
        const { id: userId } = req.user;

        const company = await Company.findOne({ userId });
        if (!company) {
            throw new NotFoundError('Không tìm thấy thông tin công ty');
        }

        const companyId = company._id;

        // Get stats
        const [totalJobs, activeJobs, totalApplications, pendingApplications, interviewApplications, totalViews] =
            await Promise.all([
                Job.countDocuments({ companyId }),
                Job.countDocuments({ companyId, status: 'active' }),
                JobApplication.countDocuments({ companyId }),
                JobApplication.countDocuments({ companyId, status: 'pending' }),
                JobApplication.countDocuments({ companyId, status: 'interview' }),
                Job.aggregate([
                    { $match: { companyId: company._id } },
                    { $group: { _id: null, total: { $sum: '$views' } } },
                ]),
            ]);

        // Get 7-day trend data
        const now = new Date();
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

        const cvTrend = await JobApplication.aggregate([
            {
                $match: {
                    companyId: company._id,
                    createdAt: { $gte: sevenDaysAgo },
                },
            },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
                    cv: { $sum: 1 },
                },
            },
            { $sort: { _id: 1 } },
        ]);

        // Get views trend (from jobs)
        const viewsTrend = await Job.aggregate([
            { $match: { companyId: company._id } },
            { $unwind: { path: '$viewsHistory', preserveNullAndEmptyArrays: true } },
            {
                $match: {
                    'viewsHistory.date': { $gte: sevenDaysAgo },
                },
            },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$viewsHistory.date' } },
                    views: { $sum: '$viewsHistory.count' },
                },
            },
            { $sort: { _id: 1 } },
        ]);

        // Combine into 7-day array
        const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
        const trendData = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
            const dateStr = date.toISOString().split('T')[0];
            const dayOfWeek = dayNames[date.getDay()];

            const cvData = cvTrend.find((d) => d._id === dateStr);
            const viewsData = viewsTrend.find((d) => d._id === dateStr);

            trendData.push({
                date: dayOfWeek,
                fullDate: dateStr,
                cv: cvData?.cv || 0,
                views: viewsData?.views || 0,
            });
        }

        // Recent applications
        const recentApplications = await JobApplication.find({ companyId })
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('userId', 'fullName email avatar')
            .populate('jobId', 'title');

        // Upcoming interviews
        const upcomingInterviews = await JobApplication.find({
            companyId,
            status: 'interview',
        })
            .sort({ 'interview.date': 1 })
            .limit(5)
            .populate('userId', 'fullName email avatar phone')
            .populate('jobId', 'title');

        // Get wallet
        const wallet = await Wallet.findOne({ companyId });

        res.status(200).json({
            success: true,
            data: {
                stats: {
                    totalJobs,
                    activeJobs,
                    totalApplications,
                    pendingApplications,
                    interviewApplications,
                    totalViews: totalViews[0]?.total || 0,
                    walletBalance: wallet?.balance || 0,
                },
                trendData,
                recentApplications,
                upcomingInterviews,
            },
        });
    }

    async getAllCompany(req, res) {
        const companies = await Company.find().populate('userId').populate('industry');
        return new OK({
            message: 'Lấy thông tin công ty thành công',
            metadata: companies,
        }).send(res);
    }

    async updateStatusCompany(req, res) {
        const { id } = req.params;
        const { status, reason } = req.body;

        const findCompany = await Company.findByIdAndUpdate(id, { status }, { new: true }).populate('industry');

        if (status === 'approved') {
            await SendMailCompanyVerified(findCompany);
            await Wallet.create({ companyId: findCompany._id });
        }

        if (status === 'rejected' && reason) {
            await SendMailCompanyRejected(findCompany, reason);
        }

        return new OK({
            message: 'success',
            metadata: findCompany,
        }).send(res);
    }
}

module.exports = new CompanyController();
