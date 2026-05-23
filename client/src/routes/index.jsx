import App from '../App';
import LoginUser from '../page/LoginUser';
import Register from '../page/Register';
import UserLayout from '../page/users/userLayout';
import Profile from '../page/users/profile';
import CVBuilder from '../page/cv/CVBuilder';
import MyCVs from '../page/cv/MyCVs';

// Company pages
import { CompanyLayout, Dashboard, CompanyInfo, CVManagement, JobManagement, Wallet } from '../page/company';

// Admin pages
import {
    AdminLayout,
    AdminDashboard,
    EmployerManagement,
    UserManagement,
    AdminJobManagement,
    ServicePackages,
    ArticleManagement,
    IndustryManagement,
} from '../page/admin';
import RegisterCompany from '../page/RegisterCompany';
import DetailJob from '../page/DetailJob';
import CompanyMessager from '../page/company/CompanyMessager';
import UserJob from '../page/users/userJob';
import MessagerUser from '../page/users/messagerUser';
import BlogAdmin from '../page/admin/Blog';
import DetailBlogPage from '../page/DetailBlogPage';
import ListBlogPage from '../page/Blog';
import Favourite from '../page/Favourite';
import SearchResult from '../page/SearchResult';
import AICareer from '../page/AICareer';

export const routes = [
    {
        path: '/',
        element: <App />,
    },
    {
        path: '/ai-career',
        element: <AICareer />,
    },
    {
        path: '/search',
        element: <SearchResult />,
    },
    {
        path: '/login',
        element: <LoginUser />,
    },
    {
        path: '/register',
        element: <Register />,
    },
    {
        path: '/cv',
        element: <CVBuilder />,
    },
    {
        path: '/cv/edit/:cvId',
        element: <CVBuilder />,
    },
    {
        path: '/my-cvs',
        element: <MyCVs />,
    },
    {
        path: '/register-company',
        element: <RegisterCompany />,
    },
    {
        path: '/detail/:id',
        element: <DetailJob />,
    },
    {
        path: '/blog',
        element: <ListBlogPage />,
    },
    {
        path: '/blog/:id',
        element: <DetailBlogPage />,
    },

    {
        path: '/user',
        element: <UserLayout />,
        children: [
            {
                index: true,
                element: <Profile />,
            },
            {
                path: 'profile',
                element: <Profile />,
            },
            {
                path: 'messager',
                element: <MessagerUser />,
            },
            {
                path: 'messager/:id',
                element: <MessagerUser />,
            },
            {
                path: 'applied-jobs',
                element: <UserJob />,
            },
            {
                path: 'my-cv',
                element: <MyCVs />,
            },
            {
                path: 'favourite',
                element: <Favourite />,
            },
        ],
    },
    // Company routes
    {
        path: '/company',
        element: <CompanyLayout />,
        children: [
            {
                index: true,
                element: <Dashboard />,
            },
            {
                path: 'info',
                element: <CompanyInfo />,
            },
            {
                path: 'messager',
                element: <CompanyMessager />,
            },
            {
                path: 'messager/:id',
                element: <CompanyMessager />,
            },
            {
                path: 'cv-management',
                element: <CVManagement />,
            },
            {
                path: 'jobs',
                element: <JobManagement />,
            },
            {
                path: 'wallet',
                element: <Wallet />,
            },
        ],
    },
    // Admin routes
    {
        path: '/admin',
        element: <AdminLayout />,
        children: [
            {
                index: true,
                element: <AdminDashboard />,
            },
            {
                path: 'employers',
                element: <EmployerManagement />,
            },
            {
                path: 'users',
                element: <UserManagement />,
            },
            {
                path: 'jobs',
                element: <AdminJobManagement />,
            },
            {
                path: 'industries',
                element: <IndustryManagement />,
            },
            {
                path: 'packages',
                element: <ServicePackages />,
            },
            {
                path: 'articles',
                element: <BlogAdmin />,
            },
        ],
    },
];
