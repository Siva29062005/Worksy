import { AuthProvider, RequireAuth } from './auth/AuthProvider'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Join, SignIn } from './pages/Auth'
import ApplyPage from './pages/ApplyPage'
import Applied from './pages/Applied'
import Categories from './pages/Categories'
import ExploreFreelancers from './pages/ExploreFreelancers'
import ExploreProjects from './pages/ExploreProjects'
import Home from './pages/Home'
import HowItWorks from './pages/HowItWorks'
import MyApplications from './pages/MyApplications'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<ExploreProjects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="projects/:id/apply" element={<RequireAuth><ApplyPage /></RequireAuth>} />
          <Route path="projects/:id/applied" element={<RequireAuth><Applied /></RequireAuth>} />
          <Route path="applications" element={<RequireAuth><MyApplications /></RequireAuth>} />
          <Route path="freelancers" element={<ExploreFreelancers />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="categories" element={<Categories />} />
          <Route path="sign-in" element={<SignIn />} />
          <Route path="join" element={<Join />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
