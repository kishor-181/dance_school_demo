import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import RoleProtectedRoute from './components/RoleProtectedRoute';
import Home from './pages/Home';
import About from './pages/About';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import AdminDashboard from './pages/AdminDashboard';
import './styles/global.css';



function Layout() {
  const location = useLocation();
  const authPages = ['/login', '/signup', '/forgot-password'];
  const adminPages = ['/admin/dashboard'];
  const isAuthPage = authPages.includes(location.pathname);
  const isAdminPage = adminPages.some(page => location.pathname.startsWith('/admin'));

  return (
    <>
      {!isAuthPage && !isAdminPage && <Header />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={
          <RoleProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </RoleProtectedRoute>
        } />
        
        {/* User Routes */}
        <Route path="/" element={
          <RoleProtectedRoute requiredRole="user">
            <Home />
          </RoleProtectedRoute>
        } />
        <Route path="/about" element={
          <RoleProtectedRoute requiredRole="user">
            <About />
          </RoleProtectedRoute>
        } />
        <Route path="/faq" element={
          <RoleProtectedRoute requiredRole="user">
            <FAQ />
          </RoleProtectedRoute>
        } />
        <Route path="/contact" element={
          <RoleProtectedRoute requiredRole="user">
            <Contact />
          </RoleProtectedRoute>
        } />
      </Routes>
      {!isAuthPage && !isAdminPage && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
