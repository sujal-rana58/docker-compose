import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute';

// Import Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import EditContent from './pages/EditContent';
import Navbar from './components/Navbar';

// Import Toast for Error Handling (Requirement #6)
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        {/* Navbar shows on every page, handles Logout (Requirement #3) */}
        <Navbar />
        
        <div className="container">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes (Requirement #4) */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* Create Content Route (Requirement #5) */}
            <Route 
              path="/create" 
              element={
                <ProtectedRoute>
                  <EditContent isEdit={false} />
                </ProtectedRoute>
              } 
            />

            {/* Update Content Route (Requirement #5) */}
            <Route 
              path="/edit/:id" 
              element={
                <ProtectedRoute>
                  <EditContent isEdit={true} />
                </ProtectedRoute>
              } 
            />

            {/* Redirect any unknown routes to login or dashboard */}
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </div>

        {/* Global Toast for Error Notifications (Requirement #6) */}
        <ToastContainer position="top-right" autoClose={3000} />
      </Router>
    </AuthProvider>
  );
}

export default App;
