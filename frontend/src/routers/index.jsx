// layout
import MainRoutes from '@/routers/MainRoutes'
import ErrorPage from '@/pages/ErrorPage';
const useAppRoutes = () => {
  return [...MainRoutes, {
    path: '*',
    element: <ErrorPage />
  }]
};


export default useAppRoutes;