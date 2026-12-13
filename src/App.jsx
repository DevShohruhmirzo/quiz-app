import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import MainLayout from "./layout/MainLayout"
import ErrorPage from "./pages/ErrorPage"
import Home from "./pages/Home"
import Quiz from "./pages/Quiz"
import Review from './components/Review'

function App() {
  const router = createBrowserRouter([
    {
      path:"/",
      element: <MainLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          index:true,
          element:<Home/>,
        },
        {
          path:"/quiz/:title",
          element:<Quiz/>,
        },
        { path: "review", element: <Review/> },

      ]
    }
  ])

  return <RouterProvider router={router}/>
}

export default App
