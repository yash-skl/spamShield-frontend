import './App.css'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import Home from './components/Home';
import Navbar from './components/shared/Navbar';
import Footer from './components/shared/Footer';

// Error Boundary Component
const ErrorBoundary = ({ error }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Something went wrong!</h1>
        <p className="text-gray-600 mb-4">{error?.message || 'An unexpected error occurred'}</p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
        >
          Refresh Page
        </button>
      </div>
    </div>
  );
};

const router = createBrowserRouter([
  {
    element: (
      <>
        <Navbar />
        <Outlet />
        <Footer />
      </>
    ),
    errorElement: <ErrorBoundary />,
    children: [
      {
        path: '/',
        element: <Home />
      }
    ]
  }
]);

function AppContent() {
  return (
      <div>
        <RouterProvider router={router} />
      </div>
  );
}

function App() {

  return (
    <>
      <AppContent />
    </>
  )
}

export default App