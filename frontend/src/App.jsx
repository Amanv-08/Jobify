import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import Profile from './pages/Profile.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import Jobs from './pages/Jobs.jsx';
import MyApplications from './pages/MyApplications.jsx';
import RecruiterDashboard from './pages/RecruiterDashboard.jsx';
import CreateJob from './pages/CreateJob.jsx';
import EditJob from './pages/EditJob.jsx';
import SavedJobs from './pages/SavedJobs.jsx';
import JobDetails from './pages/JobDetails.jsx';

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

          <Route path='/my-applications' element={
            <ProtectedRoute>
              <MyApplications />
            </ProtectedRoute>
          } />

          <Route path='/recruiter/dashboard' element={
            <ProtectedRoute allowedRoles={['recruiter']}>
              <RecruiterDashboard />
            </ProtectedRoute>
          } />

          <Route path='/create-job' element={
            <ProtectedRoute allowedRoles={['recruiter']}>
              <CreateJob />
            </ProtectedRoute>
          } />

          <Route path='/edit-job/:id' element={
            <ProtectedRoute allowedRoles={['recruiter']}>
              <EditJob />
            </ProtectedRoute>
          } />

          <Route path='/saved-jobs' element={
            <ProtectedRoute allowedRoles={['seeker']}>
              <SavedJobs/>
            </ProtectedRoute>
          }>
          </Route>

          <Route path='/jobs/:id' element={<JobDetails/>}/>
          
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;