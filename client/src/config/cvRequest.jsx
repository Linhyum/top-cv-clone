import { apiClient } from './axiosClient';
import { request } from './request';

const apiCV = '/api/cv';

// Lấy tất cả CV của user (cần đăng nhập)
export const requestGetAllCVs = async () => {
    const res = await apiClient.get(apiCV);
    return res.data;
};

// Lấy CV theo ID (cần đăng nhập)
export const requestGetCVById = async (cvId) => {
    const res = await apiClient.get(`${apiCV}/${cvId}`);
    return res.data;
};

// Tạo CV mới (cần đăng nhập)
export const requestCreateCV = async (data) => {
    const res = await apiClient.post(apiCV, data);
    return res.data;
};

// Cập nhật CV (cần đăng nhập)
export const requestUpdateCV = async (cvId, data) => {
    const res = await apiClient.put(`${apiCV}/${cvId}`, data);
    return res.data;
};

// Xóa CV (cần đăng nhập)
export const requestDeleteCV = async (cvId) => {
    const res = await apiClient.delete(`${apiCV}/${cvId}`);
    return res.data;
};

// Clone CV (cần đăng nhập)
export const requestCloneCV = async (cvId) => {
    const res = await apiClient.post(`${apiCV}/${cvId}/clone`);
    return res.data;
};

// Set CV mặc định (cần đăng nhập)
export const requestSetDefaultCV = async (cvId) => {
    const res = await apiClient.patch(`${apiCV}/${cvId}/default`);
    return res.data;
};

// Xuất PDF với CV đã lưu (cần đăng nhập)
export const requestExportPDFById = async (cvId, template = 'modern') => {
    const res = await apiClient.get(`${apiCV}/${cvId}/export-pdf?template=${template}`, {
        responseType: 'blob',
    });
    return res.data;
};

// Xuất PDF trực tiếp từ data (không cần đăng nhập - dành cho guest)
export const requestExportPDFDirect = async (cvData, template = 'modern') => {
    const res = await request.post(`${apiCV}/export-pdf`, { cv: cvData, template }, { responseType: 'blob' });
    return res.data;
};

// Helper function để download PDF từ blob
export const downloadPDFBlob = (blob, filename = 'cv.pdf') => {
    const url = window.URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
};

// Upload avatar cho CV
export const requestUploadCVAvatar = async (cvId, file) => {
    const formData = new FormData();
    formData.append('avatar', file);

    const res = await apiClient.post(`${apiCV}/${cvId}/avatar`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return res.data;
};
