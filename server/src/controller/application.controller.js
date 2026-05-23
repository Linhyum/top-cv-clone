const { BadRequestError, NotFoundError, ForbiddenError } = require('../core/error.response');
const { OK } = require('../core/success.response');

const JobApplication = require('../models/jobApplication.model');
const Company = require('../models/company.model');
const jobApplicationModel = require('../models/jobApplication.model');
const SendMailInterviewSchedule = require('../mail/sendMailInterviewSchedule');
const SendMailInterviewRejected = require('../mail/sendMailInterviewRejected');

class ApplicationController {
    async applyForJob(req, res, next) {
        const { jobId } = req.body;
        const { id: userId } = req.user;
        const { fullName, phone, email, coverLetter, companyId } = req.body;
        const cvFile = req.file;

        if (!jobId || !userId || !fullName || !phone || !email || !coverLetter || !cvFile) {
            throw new BadRequestError('Missing required fields');
        }

        const jobApplication = await JobApplication.create({
            jobId,
            companyId,
            userId,
            fullName,
            phone,
            email,
            coverLetter,
            cvId: cvFile.filename,
        });

        return new OK({
            message: 'Ứng tuyển thành công',
            metadata: jobApplication,
        }).send(res);
    }

    async getAllJobApplications(req, res, next) {
        const { id: userId } = req.user;
        const findCompany = await Company.findOne({ userId });
        const applications = await JobApplication.find({ companyId: findCompany._id }).populate('jobId');
        return new OK({
            message: 'Lấy danh sách ứng tuyển thành công',
            metadata: applications,
        }).send(res);
    }

    async accpectJobApplication(req, res, next) {
        const { cvId, date, location, notes, time } = req.body;
        const findApplication = await jobApplicationModel.findOne({ _id: cvId }).populate('jobId');
        if (!findApplication) {
            throw new NotFoundError('Không tìm thấy ứng tuyển');
        }
        findApplication.status = 'interview';
        findApplication.interview = {
            date,
            location,
            notes,
            time,
        };
        await findApplication.save();
        const findCompany = await Company.findOne({ _id: findApplication.companyId });
        await SendMailInterviewSchedule(findApplication, findCompany, findApplication.jobId);
        return new OK({
            message: 'Duyệt ứng tuyển thành công',
            metadata: findApplication,
        }).send(res);
    }

    async rejectJobApplication(req, res, next) {
        const { cvId, reason } = req.body;
        const findApplication = await jobApplicationModel.findOne({ _id: cvId }).populate('jobId');
        if (!findApplication) {
            throw new NotFoundError('Không tìm thấy ứng tuyển');
        }
        findApplication.status = 'rejected';
        findApplication.rejection = {
            reason,
            rejectedAt: new Date(),
        };
        await findApplication.save();
        const findCompany = await Company.findOne({ _id: findApplication.companyId });
        await SendMailInterviewRejected(findApplication, findCompany, findApplication.jobId, reason);
        return new OK({
            message: 'Từ chối ứng tuyển thành công',
            metadata: findApplication,
        }).send(res);
    }

    async getJobsByUser(req, res) {
        const { id } = req.user;
        const jobs = await JobApplication.find({ userId: id }).populate('jobId').populate('companyId');
        return new OK({
            message: 'success',
            metadata: jobs,
        }).send(res);
    }
}

module.exports = new ApplicationController();
