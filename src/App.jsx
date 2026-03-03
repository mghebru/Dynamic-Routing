import './App.css'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import {posts} from './lib/Posts'
import Blogs from './pages/Blogs'
import BlogDetails from './pages/BlogDetails'
import UserProfile from './components/UserProfile'
import LoginButton from './components/LoginButton'
import LogoutButton from './components/LogoutButton'

import {AuthProvider} from './context/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Admin from './pages/Admin'
// Pages
import BlogIndex from './pages/BlogDetails'
import BlogPost from './pages/Blogs'
import Login from './pages/Login'

function App() {

  return (
    <>
  {/* <AuthProvider>
        <nav>
          <ul>
            <li><Link to="/">Blogs</Link></li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<Blogs />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />
        </Routes>
        <UserProfile />
        <LoginButton />
        <LogoutButton />
      </AuthProvider> */}
        <AuthProvider>
    
        <Navbar />

        <Routes>
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />
        </Routes>
      
    </AuthProvider>
    </>
  )
}

export default App
