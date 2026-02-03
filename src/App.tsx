import HomePage from './components/Pages/Home'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ThemeProvider from './contexts/ThemeContext'
import Header from './components/Header'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Plakater from './components/Pages/Plakater'
import OmOs from './components/Pages/OmOs'
import Kontakt from './components/Pages/Kontakt'
import Login from './components/Pages/Login'
import Cart from './components/Pages/Cart'
import Details from './components/Pages/Details'

const footerInfo = {
  address: 'Øster Uttrupvej 1',
  cvr: '12345678',
  mail: 'info@plakatshoppen.dk',
}

function PageRoutes() {
  const pathname = useLocation().pathname
  return (
    <Routes>
      <Route path="/" element={<><Header /><HomePage /></>}/>
      <Route path="/plakater" element={<Plakater key={pathname} />} />
      <Route path="/plakater/list_by_genre/:genre" element={<Plakater key={pathname} />} />
      <Route path="/om-os" element={<OmOs />} />
      <Route path="/kontakt" element={<Kontakt />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/details/:slug" element={<Details />} />
    </Routes>
  )
}
function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <div className="min-h-screen bg-background dark:bg-gray-950 px-6 sm:px-10 lg:px-16 overflow-x-hidden">
            <div className="max-w-5xl mx-auto bg-content dark:bg-gray-900 shadow-lg min-w-0">
              <NavBar
                title="WALLYWOOD"
                home="HOME"
                plakater="PLAKATER"
                omOs="OM OS"
                kontakt="KONTAKT"
                logIn="LOGIN"
                cart=""
              />
              <main>
                <PageRoutes />
              </main>
              <Footer {...footerInfo} />
            </div>
          </div>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}
export default App
