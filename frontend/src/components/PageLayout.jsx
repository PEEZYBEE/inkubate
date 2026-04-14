import { Outlet } from 'react-router-dom'

import Footer from './Footer'
import Navbar from './Navbar'

function PageLayout() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}

export default PageLayout
