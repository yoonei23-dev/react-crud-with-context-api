import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Create from './components/Create.jsx';
import Read from './components/Read.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Create />
  },
  {
    path: "/read",
    element: <Read />
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <RouterProvider router={router} />
  </StrictMode>,
)
