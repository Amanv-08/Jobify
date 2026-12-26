
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Profile from './pages/Profile.jsx';
import Jobs from './pages/Jobs.jsx';
import MyApplications from './pages/MyApplications.jsx';
import RecruiterDashboard from './pages/RecruiterDashboard.jsx';
import CreateJob from './pages/CreateJob.jsx';
import EditJob from './pages/EditJob.jsx';
import SavedJobs from './pages/SavedJobs.jsx';
import JobDetails from './pages/JobDetails.jsx';

import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

function App() {

  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          {/* Home page */}
          <Route path='/' element={<Home />} />

          {/* Authentication pages */}
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />

          {/* Profile page */}
          <Route
            path='/profile'
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Public jobs pages */}
          <Route path='/jobs' element={<Jobs />} />
          <Route path='/jobs/:id' element={<JobDetails />} />

          {/* Seeker routes */}
          <Route
            path='/my-applications'
            element={
              <ProtectedRoute allowedRoles={['seeker']}>
                <MyApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path='/saved-jobs'
            element={
              <ProtectedRoute allowedRoles={['seeker']}>
                <SavedJobs />
              </ProtectedRoute>
            }
          />

          {/* Recruiter routes */}
          <Route
            path='/recruiter/dashboard'
            element={
              <ProtectedRoute allowedRoles={['recruiter']}>
                <RecruiterDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path='/create-job'
            element={
              <ProtectedRoute allowedRoles={['recruiter']}>
                <CreateJob />
              </ProtectedRoute>
            }
          />

          <Route
            path='/edit-job/:id'
            element={
              <ProtectedRoute allowedRoles={['recruiter']}>
                <EditJob />
              </ProtectedRoute>
            }
          />

          {/* 404 page */}
          <Route
            path='*'
            element={
              <div className='min-h-screen bg-slate-950 flex flex-col justify-center items-center text-white'>
                <h1 className='text-6xl font-bold text-blue-500'>
                  404
                </h1>

                <p className='text-xl mt-4'>
                  Page Not Found
                </p>
              </div>
            }
          />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;