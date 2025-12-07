import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
//  路由
import { RouterProvider, createBrowserRouter } from 'react-router'
import useAppRoutes from '@/routers'


function App() {

  const routes = useAppRoutes();
  const router = createBrowserRouter(routes);

  return (
    <RouterProvider router={router} />
  )
}

export default App