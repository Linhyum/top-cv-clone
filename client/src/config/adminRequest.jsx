import { apiClient } from './axiosClient';

// ==================== DASHBOARD ====================
export const getAdminStats = async () => {
    const response = await apiClient.get('/api/admin/stats');
    return response.data;
};

// ==================== EMPLOYERS ====================
export const getAllEmployers = async (params = {}) => {
    const response = await apiClient.get('/api/admin/employers', { params });
    return response.data;
};

export const getEmployerById = async (id) => {
    const response = await apiClient.get(`/api/admin/employers/${id}`);
    return response.data;
};

export const verifyEmployer = async (id) => {
    const response = await apiClient.patch(`/api/admin/employers/${id}/verify`);
    return response.data;
};

export const banEmployer = async (id, reason) => {
    const response = await apiClient.patch(`/api/admin/employers/${id}/ban`, { reason });
    return response.data;
};

export const unbanEmployer = async (id) => {
    const response = await apiClient.patch(`/api/admin/employers/${id}/unban`);
    return response.data;
};

// ==================== USERS ====================
export const getAllUsers = async (params = {}) => {
    const response = await apiClient.get('/api/admin/users', { params });
    return response.data;
};

export const getUserById = async (id) => {
    const response = await apiClient.get(`/api/admin/users/${id}`);
    return response.data;
};

export const banUser = async (id, reason) => {
    const response = await apiClient.patch(`/api/admin/users/${id}/ban`, { reason });
    return response.data;
};

export const unbanUser = async (id) => {
    const response = await apiClient.patch(`/api/admin/users/${id}/unban`);
    return response.data;
};

// ==================== JOBS ====================
export const getAllJobsAdmin = async (params = {}) => {
    const response = await apiClient.get('/api/admin/jobs', { params });
    return response.data;
};

export const approveJob = async (id) => {
    const response = await apiClient.patch(`/api/admin/jobs/${id}/approve`);
    return response.data;
};

export const rejectJob = async (id, reason) => {
    const response = await apiClient.patch(`/api/admin/jobs/${id}/reject`, { reason });
    return response.data;
};

export const removeJob = async (id) => {
    const response = await apiClient.delete(`/api/admin/jobs/${id}`);
    return response.data;
};

// ==================== SERVICE PACKAGES ====================
export const getAllPackages = async () => {
    const response = await apiClient.get('/api/admin/packages');
    return response.data;
};

export const createPackage = async (data) => {
    const response = await apiClient.post('/api/admin/packages', data);
    return response.data;
};

export const updatePackage = async (id, data) => {
    const response = await apiClient.put(`/api/admin/packages/${id}`, data);
    return response.data;
};

export const deletePackage = async (id) => {
    const response = await apiClient.delete(`/api/admin/packages/${id}`);
    return response.data;
};

export const togglePackageStatus = async (id) => {
    const response = await apiClient.patch(`/api/admin/packages/${id}/toggle`);
    return response.data;
};

// ==================== ARTICLES ====================
export const getAllArticles = async (params = {}) => {
    const response = await apiClient.get('/api/admin/articles', { params });
    return response.data;
};

export const getArticleById = async (id) => {
    const response = await apiClient.get(`/api/admin/articles/${id}`);
    return response.data;
};

export const createArticle = async (data) => {
    const response = await apiClient.post('/api/admin/articles', data);
    return response.data;
};

export const updateArticle = async (id, data) => {
    const response = await apiClient.put(`/api/admin/articles/${id}`, data);
    return response.data;
};

export const deleteArticle = async (id) => {
    const response = await apiClient.delete(`/api/admin/articles/${id}`);
    return response.data;
};

export const publishArticle = async (id) => {
    const response = await apiClient.patch(`/api/admin/articles/${id}/publish`);
    return response.data;
};

export const toggleFeatureArticle = async (id) => {
    const response = await apiClient.patch(`/api/admin/articles/${id}/feature`);
    return response.data;
};

// ==================== TRANSACTIONS ====================
export const getAllTransactions = async (params = {}) => {
    const response = await apiClient.get('/api/admin/transactions', { params });
    return response.data;
};

export const confirmTopUp = async (transactionId) => {
    const response = await apiClient.patch(`/api/admin/transactions/${transactionId}/confirm`);
    return response.data;
};
