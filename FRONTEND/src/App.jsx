import './App.css'
import { lazy, Suspense } from "react"
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Component/Home'
import MainLayout from './MainLayout'
import About from './About'
import Login from './Component/Login'
import { Slide, ToastContainer } from 'react-toastify';
import ForgotPassword from './Pages/ForgotPassword/ForgotPassword'
import ProductsPage from './Pages/Products/ProductsPage'
import CategoryProducts from './Pages/Products/CategoryProducts'
import PageNotFound from './Pages/PageNotFound'


const ProductPage = lazy(() => import('./Pages/Products/ProductPage'))

function App() {

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={true}
        newestOnTop={true}
        closeOnClick={false}
        rtl={false}
        draggable
        pauseOnHover
        stacked
        transition={Slide}
      />
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* Layout */}

        <Route element={<MainLayout />}>
          {/* Home Component */}
          <Route path="/home" element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/products' element={<ProductsPage />} />
          <Route path='/category-products/:slug' element={<CategoryProducts />} />
          <Route
            path='/product/:slug'
            element={
              <Suspense fallback={
                <div className='h-1/2 w-full flex justify-center items-center font-bold'>
                  Loading...
                </div>}>
                <ProductPage />
              </Suspense>
            } />
        </Route>

        <Route path="/user">
          <Route path="login" element={<Login />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="*" element={<PageNotFound />} />
        </Route>

        <Route path='*' element={<PageNotFound />} />
      </Routes>
    </>
  )
}

export default App
