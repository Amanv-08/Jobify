import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import Profile from './pages/Profile.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import Jobs from './pages/Jobs.jsx';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Existing landing page */}
          <Route path='/'
            element={<Home />} />

          {/* Authentication pages */}
          <Route
            path='/login'
            element={<Login />} />

          <Route
            path='/register'
            element={<Register />} />

          <Route
            path='/profile'
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route path='/jobs' element={<Jobs />} />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;