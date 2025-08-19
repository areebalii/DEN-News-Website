import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home';
import DetailsPage from './components/DetailsPage';
import { NewsProvider } from './context/NewsContext';
import Layout from './layout/Layout';

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,   
      children: [
        {
          index: true,        // default route at "/"
          element: <Home />,
        },
        {
          path: "details/:id",
          element: <DetailsPage />,
        },
      ]
    }
  ]);

  return (
    <NewsProvider>
      <RouterProvider router={router} />
    </NewsProvider>
  )
}

export default App;
