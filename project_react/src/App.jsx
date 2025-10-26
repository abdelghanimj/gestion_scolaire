import './App.scss'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Sidebar from './components/admin/Sidebar'
import { BrowserRouter , Route, Routes } from 'react-router-dom'
import StudentList from './components/admin/student/StudentList'
import ClassList from './components/admin/ClassList'
import TeacherList from './components/admin/TeacherList'
import NoteList from './components/admin/NoteList'
import Bulletin from './pages/Bulletin'
import SidebarEtudiant from './components/etudiant/SidebarEtudiant'
import MatiereEtudiant from './components/etudiant/MatiereEtudiant'
import NoteEtudiant from './components/etudiant/NoteEtudiant'
import DashboardEtudiant from './components/etudiant/DashboardEtudiant'
import ProfilEtudiant from './components/etudiant/ProfilEtudiant'
import AddStudent from './components/admin/student/AddStudent'
import EditStudent from './components/admin/student/EditStudent'
import ProtectedRoute from './ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PAGE LOGIN */}
        <Route path="/" element={<Login />} />

        {/* 🧑‍💼 ADMIN ROUTES */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <div className="app-container">
                <Sidebar />
                <div className="main-content"><Dashboard /></div>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/students"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <div className="app-container">
                <Sidebar />
                <div className="main-content"><StudentList /></div>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/addStudent"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <div className="app-container">
                <Sidebar />
                <div className="main-content"><AddStudent /></div>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/editStudent/:id"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <div className="app-container">
                <Sidebar />
                <div className="main-content"><EditStudent /></div>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/classes"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <div className="app-container">
                <Sidebar />
                <div className="main-content"><ClassList /></div>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/teachers"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <div className="app-container">
                <Sidebar />
                <div className="main-content"><TeacherList /></div>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/notes"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <div className="app-container">
                <Sidebar />
                <div className="main-content"><NoteList /></div>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/notes/:id"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <div className="app-container">
                <Sidebar />
                <div className="main-content"><Bulletin /></div>
              </div>
            </ProtectedRoute>
          }
        />

        {/* 👨‍🎓 ETUDIANT ROUTES */}
        <Route
          path="/etudiant/dashboard"
          element={
            <ProtectedRoute allowedRoles={["etudiant"]}>
              <div className="app-container">
                <SidebarEtudiant />
                <div className="main-content"><DashboardEtudiant /></div>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/etudiant/matieres"
          element={
            <ProtectedRoute allowedRoles={["etudiant"]}>
              <div className="app-container">
                <SidebarEtudiant />
                <div className="main-content"><MatiereEtudiant /></div>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/etudiant/notes"
          element={
            <ProtectedRoute allowedRoles={["etudiant"]}>
              <div className="app-container">
                <SidebarEtudiant />
                <div className="main-content"><NoteEtudiant /></div>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="/etudiant/profil"
          element={
            <ProtectedRoute allowedRoles={["etudiant"]}>
              <div className="app-container">
                <SidebarEtudiant />
                <div className="main-content"><ProfilEtudiant /></div>
              </div>
            </ProtectedRoute>
          }
        />

        {/* PAGE NON AUTORISÉE */}
        <Route path="/unauthorized" element={<h1>⛔ Accès refusé</h1>} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
