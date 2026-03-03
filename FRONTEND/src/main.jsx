import './index.css'
import App from './App.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google';
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthContextProvider } from './Context/AuthContext.jsx'
import { CategoryProvider } from './Context/CategoryContext.jsx';
import { ProductProvider } from './Context/ProductContext.jsx';



createRoot(document.getElementById('root')).render(
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_AUTH_ID}>
        <BrowserRouter>
            <AuthContextProvider>
                <CategoryProvider>
                    <ProductProvider>
                        <App />
                    </ProductProvider>
                </CategoryProvider>
            </AuthContextProvider>
        </BrowserRouter>
    </GoogleOAuthProvider>

)
