import { apiClient } from './axiosClient';

// ==================== COMPANY ====================
export const getMyCompany = async () => {
    const response = await apiClient.get('/api/company/me');
    return response.data;
};

export const updateCompany = async (data) => {
    const response = await apiClient.put('/api/company/me', data);
    return response.data;
};

export const uploadCompanyLogo = async (logo) => {
    const response = await apiClient.put('/api/company/me/logo', { logo });
    return response.data;
};

export const uploadCompanyCover = async (cover) => {
    const response = await apiClient.put('/api/company/me/cover', { cover });
    return response.data;
};

export const getDashboardStats = async () => {
    const response = await apiClient.get('/api/company/dashboard');
    return response.data;
};

// ==================== WALLET ====================
export const getWallet = async () => {
    const response = await apiClient.get('/api/wallet');
    return response.data;
};

export const getTransactions = async (params = {}) => {
    const response = await apiClient.get('/api/wallet/transactions', { params });
    return response.data;
};

export const getTopUpPackages = async () => {
    const response = await apiClient.get('/api/wallet/topup-packages');
    return response.data;
};

export const createTopUp = async (data) => {
    const response = await apiClient.post('/api/wallet/topup', data);
    return response.data;
};

export const cancelTopUp = async (transactionId) => {
    const response = await apiClient.delete(`/api/wallet/topup/${transactionId}`);
    return response.data;
};

// ==================== JOBS ====================
export const getCompanyJobs = async (params = {}) => {
    const response = await apiClient.get('/api/jobs', { params });
    return response.data;
};

export const getJobById = async (id) => {
    const response = await apiClient.get(`/api/jobs/${id}`);
    return response.data;
};

export const createJob = async (data) => {
    const response = await apiClient.post('/api/jobs', data);
    return response.data;
};

export const updateJob = async (id, data) => {
    const response = await apiClient.put(`/api/jobs/${id}`, data);
    return response.data;
};

export const deleteJob = async (id) => {
    const response = await apiClient.delete(`/api/jobs/${id}`);
    return response.data;
};

export const toggleJobStatus = async (id) => {
    const response = await apiClient.patch(`/api/jobs/${id}/toggle-status`);
    return response.data;
};

export const duplicateJob = async (id) => {
    const response = await apiClient.post(`/api/jobs/${id}/duplicate`);
    return response.data;
};

export const boostJob = async (id, packageId) => {
    const response = await apiClient.post(`/api/jobs/${id}/boost`, { packageId });
    return response.data;
};

export const getBoostPackages = async () => {
    const response = await apiClient.get('/api/jobs/boost-packages');
    return response.data;
};

export const searchJobs = async (params = {}) => {
    const response = await apiClient.get('/api/jobs/search', { params });
    return response.data;
};

// ==================== APPLICATIONS ====================
export const getCompanyApplications = async (params = {}) => {
    const response = await apiClient.get('/api/applications/company', { params });
    return response.data;
};

export const getApplicationById = async (id) => {
    const response = await apiClient.get(`/api/applications/company/${id}`);
    return response.data;
};

export const getApplicationsStats = async () => {
    const response = await apiClient.get('/api/applications/company/stats');
    return response.data;
};

export const markAsReviewing = async (id) => {
    const response = await apiClient.patch(`/api/applications/company/${id}/reviewing`);
    return response.data;
};

export const scheduleInterview = async (id, data) => {
    const response = await apiClient.post(`/api/applications/company/${id}/interview`, data);
    return response.data;
};

export const updateInterview = async (id, data) => {
    const response = await apiClient.put(`/api/applications/company/${id}/interview`, data);
    return response.data;
};

export const acceptApplication = async (id) => {
    const response = await apiClient.patch(`/api/applications/company/${id}/accept`);
    return response.data;
};

export const rejectApplication = async (id, reason) => {
    const response = await apiClient.patch(`/api/applications/company/${id}/reject`, { reason });
    return response.data;
};

export const addCompanyNotes = async (id, notes) => {
    const response = await apiClient.patch(`/api/applications/company/${id}/notes`, { notes });
    return response.data;
};

// ==================== CANDIDATE APPLICATIONS ====================
export const applyForJob = async (data) => {
    const response = await apiClient.post('/api/applications/apply', data);
    return response.data;
};

export const getMyApplications = async (params = {}) => {
    const response = await apiClient.get('/api/applications/my', { params });
    return response.data;
};

export const cancelMyApplication = async (id) => {
    const response = await apiClient.delete(`/api/applications/my/${id}`);
    return response.data;
};

export const confirmInterview = async (id) => {
    const response = await apiClient.patch(`/api/applications/my/${id}/confirm-interview`);
    return response.data;
};

export const requestCreateCompany = async (data) => {
    const response = await apiClient.post('/api/company/create', data);
    return response.data;
};

export const requestGetAllCompany = async () => {
    const response = await apiClient.get('/api/company/list');
    return response.data;
};

export const requestUpdateStatusCompany = async (id, data) => {
    const response = await apiClient.put(`/api/company/update/${id}`, data);
    return response.data;
};
