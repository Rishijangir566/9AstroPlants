
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'
import First from './Pages/FirstPage/First';
import Home from './Pages/home/Home';
import Login from './Pages/loginForm/Login';
import Register from './Pages/registerform/Register';
import ProductForm from './Admin/addproduct';
import GoogleCallback from './components/GoogleCallback';

const Router = createBrowserRouter([
  {
    path: "/",
    element: <First />,
    children: [ 
      {
        index: true,
        element: <Login />,
      },
      {
        path:"/register",
        element: <Register />,
      },
      {
        path:"/home",
        element: <Home />,
      },
      {
        path:"/admin/addproduct",
        element: <ProductForm />,
      },
      {
        path:"/google/callback",
        element: <GoogleCallback />,
      },
      
    ],
  },
]);


function App() {

  return (
     <RouterProvider router={Router} />
  )
}

export default App
