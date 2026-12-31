import './App.css'
import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage.jsx'
import ArticlePage from './pages/ArticlePage.jsx'
import ArticlesPage from './pages/ArticlesPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import UnauthenticatedRoute from './components/UnauthenticatedRoute.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import ManageArticlesPage from './pages/ManageArticlesPage.jsx'
import ArticleEditorPage from './pages/ArticleEditorPage.jsx'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/article/:id" element={<ArticlePage />} />
          <Route
            path="/signup"
            element={
              <UnauthenticatedRoute>
                <SignUpPage />
              </UnauthenticatedRoute>
            }
          />
          <Route
            path="/signin"
            element={
              <UnauthenticatedRoute>
                <SignInPage />
              </UnauthenticatedRoute>
            }
          />
          <Route
            path="/editor"
            element={
              <ProtectedRoute>
                <ArticleEditorPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/editor/:id"
            element={
              <ProtectedRoute>
                <ArticleEditorPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/manage-articles"
            element={
              <ProtectedRoute>
                <ManageArticlesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-articles"
            element={
              <ProtectedRoute>
                <ManageArticlesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App