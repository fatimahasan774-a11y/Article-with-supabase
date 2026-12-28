import './App.css'
import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage.jsx'
import ArticlePage from './pages/ArticlePage'
import ArticlesPage from './pages/ArticlesPage'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div>
      <Header/>
      <main>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/articles' element={<ArticlesPage />} />
          <Route path='/article/:id' element={<ArticlePage />} />
        </Routes>
      </main>
      <Footer/>
    </div>
  )
}

export default App


