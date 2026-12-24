import { Routes, Route } from 'react-router'
import HomePage from './pages/HomePage'
import DepartmentPage from './pages/DepartmentPage'
import NotFoundPage from './pages/NotFoundPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AdminLayout from './components/admin/AdminLayout'
import AdminComingSoonPage from './pages/admin/AdminComingSoonPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminMembersPage from './pages/admin/AdminMembersPage'
import ComingSoonPage from './pages/ComingSoonPage'
import { adminMenu } from './data/adminMenu'
import { comingSoonPages } from './data/comingSoonPages'

// Admin pages already rebuilt in React, by their address.
// When you rebuild another admin page, add it here. Every other admin link shows "being rebuilt".
const builtAdminPages = {
  '/admin': <AdminDashboardPage />,
  '/admin/members': <AdminMembersPage />,
}

// Which page to show for which address
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/departments/:slug" element={<DepartmentPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Website pages not rebuilt yet: they show "being rebuilt" (docs/changes/018-no-links-to-blade.md) */}
      {comingSoonPages.map((page) => (
        <Route key={page.path} path={page.path} element={<ComingSoonPage page={page} />} />
      ))}

      {/* Admin pages: all inside the admin layout with the sidebar (docs/changes/014-react-admin-sidebar.md).
          Every sidebar link gets a page: the rebuilt one, or "being rebuilt". */}
      <Route element={<AdminLayout />}>
        {adminMenu.map((group) =>
          group.links.map((link) => (
            <Route
              key={link.path}
              path={link.path}
              element={builtAdminPages[link.path] || <AdminComingSoonPage link={link} />}
            />
          )),
        )}
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
