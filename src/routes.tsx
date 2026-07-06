import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';
import HomePage from './pages/index';
import ContactPage from './pages/contact';
import PersonalLifePage from './pages/personal-life';
import EducationPage from './pages/education';
import WorkExperiencePage from './pages/work-experience';
import PhotographyPortfolioPage from './pages/photography-portfolio';
import CodingPortfolioPage from './pages/coding-portfolio';
import BlogPage from './pages/blog';
import BlogPostPage from './pages/blog-post';
import ProdNotFoundPage from './pages/_404';
import DevImageRef from './pages/dev-image-ref';
import BookShootPage from './pages/book-shoot';

const NotFoundPage = import.meta.env.DEV
  ? lazy(() => import('../dev-tools/src/PageNotFound'))
  : ProdNotFoundPage;

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    path: '/personal-life',
    element: <PersonalLifePage />,
  },
  {
    path: '/education',
    element: <EducationPage />,
  },
  {
    path: '/work-experience',
    element: <WorkExperiencePage />,
  },
  {
    path: '/photography-portfolio',
    element: <PhotographyPortfolioPage />,
  },
  {
    path: '/coding-portfolio',
    element: <CodingPortfolioPage />,
  },
  {
    path: '/blog',
    element: <BlogPage />,
  },
  {
    path: '/blog/:slug',
    element: <BlogPostPage />,
  },
  {
    path: '/dev-image-ref',
    element: <DevImageRef />,
  },
  {
    path: '/book-shoot',
    element: <BookShootPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export type Path = '/' | '/contact' | '/personal-life' | '/education' | '/work-experience' | '/photography-portfolio' | '/coding-portfolio' | '/blog';
export type Params = Record<string, string | undefined>;
