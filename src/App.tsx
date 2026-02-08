import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { DrukBot } from './components/chat/DrukBot';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Toaster } from 'sonner';

// Import All Pages
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { BookDetail } from './pages/BookDetail';
import { Auth } from './pages/Auth';
import { ReaderDashboard } from './pages/ReaderDashboard';
import { AuthorDashboard } from './pages/AuthorDashboard';
import { Editor } from './pages/Editor';
import { Reader } from './pages/Reader';

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white dark:bg-bhutan-dark transition-colors duration-300">
        {/* Navbar and Footer are hidden on the reader page for a distraction-free experience */}
        <Routes>
          <Route path="/read/:id" element={<Reader />} />
          <Route path="*" element={
            <>
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/books" element={<Catalog />} />
                  <Route path="/books/:id" element={<BookDetail />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route
                    path="/reader"
                    element={
                      <ProtectedRoute>
                        <ReaderDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/author"
                    element={
                      <ProtectedRoute requiredRole="Author">
                        <AuthorDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/editor"
                    element={
                      <ProtectedRoute requiredRole="Author">
                        <Editor />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </main>
              <Footer />
            </>
          } />
        </Routes>
        <DrukBot />
        <Toaster position="top-right" richColors />
      </div>
    </Router>
  );
};

export default App;
