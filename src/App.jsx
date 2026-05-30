import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context';
import { Layout, PrivateRoute, PublicRoute } from './components';
import { 
  Home, 
  Login, 
  Register, 
  Dashboard, 
  Datasets,
  MyDatasets, 
  Augmentations, 
  Profile,
  CreateAugmentation,
  UploadDataset,
  Contact,
  ForgotPassword,
  ResetPassword,
  VerifyEmail
} from './pages';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route 
              path="/login" 
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } 
            />
            <Route 
              path="/register" 
              element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              } 
            />
            <Route 
              path="/forgot-password" 
              element={
                <PublicRoute>
                  <ForgotPassword />
                </PublicRoute>
              } 
            />
            <Route 
              path="/reset-password/:token" 
              element={
                <PublicRoute>
                  <ResetPassword />
                </PublicRoute>
              } 
            />
            <Route 
              path="/verify-email/:token" 
              element={<VerifyEmail />} 
            />

            {/* Private Routes */}
            <Route 
              path="/dashboard" 
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/datasets" 
              element={
                <PrivateRoute>
                  <Datasets />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/my-datasets" 
              element={
                <PrivateRoute>
                  <MyDatasets />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/datasets/upload" 
              element={
                <PrivateRoute>
                  <UploadDataset />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/augmentations" 
              element={
                <PrivateRoute>
                  <Augmentations />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/augmentations/create" 
              element={
                <PrivateRoute>
                  <CreateAugmentation />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/profile" 
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              } 
            />

            {/* 404 Route */}
            <Route path="*" element={<div>404 - Page Not Found</div>} />
          </Routes>
        </Layout>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
