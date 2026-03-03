import React, { useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import CategoryMenu from './Component/Category/CategoryMenu'
import { CategoryContext } from './Context/CreatedContexts'


const Navbar = () => {

    const [menu, setMenu] = useState(false)
    const menuRef = useRef(null)
    const [isScrolled, setIsScrolled] = useState(false)

    const { categoryTree } = useContext(CategoryContext)

    useEffect(() => {
        const toogleMenu = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenu(false)
                menuRef.current.focus()
            }
        }
        document.addEventListener("mousedown", toogleMenu)

        return () => { document.removeEventListener("mousedown", toogleMenu) }
    }, [])

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true)
            } else {
                setIsScrolled(false)
            }
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <nav
            role="navigation"
            aria-label="Main navigation"
            className={`w-full flex justify-between items-center bg-white z-30
    transform transition-transform duration-700 ease-in-out
    ${isScrolled
                    ? "fixed top-0 left-0 translate-y-0 shadow-md backdrop-blur-md bg-white/60"
                    : "relative z-0 -translate-y-1"
                }
  `}
        >
            <div className="relative flex gap-5 items-center">
                {/* Logo */}
                <Link to={'/home'}>
                <img
                    src="/mainLogo.png"
                    className="h-20 md:h-25 w-40 md:w-70 object-contain"
                    alt="Company logo"
                />
                </Link>
                {/* Desktop links */}
                <div className="hidden md:flex text-lg font-semibold items-center gap-4">
                    <Link to="/home" aria-label="Go to Home page"
                        className="hover:text-[#84BD00] hover:scale-105 transition-all">
                        Home
                    </Link>
                    <Link to="/about" aria-label="Go to About page"
                        className="hover:text-[#84BD00] hover:scale-105 transition-all">
                        About
                    </Link>
                    <Link to={'/products'}
                        className="hover:text-[#84BD00] hover:scale-105 transition-all">
                        Products
                    </Link>
                    <CategoryMenu categories={categoryTree} />
                </div>

                {/* Mobile sidebar */}
                <div
                    ref={menuRef}
                    id="mobile-menu"
                    role="menu"
                    className={`fixed top-0 right-0 h-screen w-screen md:w-1/4
        md:z-50 bg-white transform transition-all duration-700 ease-in-out
        ${menu ? "translate-x-0" : "translate-x-full"}
      `}
                >
                    <div className="mt-10 md:mt-5 pr-10 md:mr-5 w-screen md:w-full md:p-3 flex justify-end">
                        <button
                            onClick={() => setMenu(false)}
                            aria-label="Close navigation menu"
                            className='cursor-pointer'
                        >
                            <i className="fa-solid fa-xmark fa-2xl md:fa-xl" aria-hidden="true"></i>
                        </button>
                    </div>

                    <div className="mt-4 md:mt-0 h-full w-full flex flex-col items-center text-2xl md:text-lg font-semibold gap-4">
                        <Link
                            to="/home"
                            role="menuitem"
                            aria-label="Go to Home page"
                            onClick={() => setMenu(false)}
                            className="hover:text-[#84BD00] hover:scale-105 transition-all"
                        >
                            Home
                        </Link>
                        <Link
                            to="/about"
                            role="menuitem"
                            aria-label="Go to About page"
                            onClick={() => setMenu(false)}
                            className="hover:text-[#84BD00] hover:scale-105 transition-all"
                        >
                            About
                        </Link>

                        <Link to={'/products'}
                            onClick={() => setMenu(false)}
                            className="hover:text-[#84BD00] hover:scale-105 transition-all">
                            Products
                        </Link>
                    </div>
                </div>
            </div>


            {/* Right icons */}
            <div className="flex items-center gap-4 md:gap-8 mr-5">
                <button aria-label="View wishlist">
                    <i className="fa-regular fa-lg md:fa-xl fa-heart hover:text-[#84BD00]" aria-hidden="true"></i>
                </button>

                <button aria-label="View shopping cart">
                    <i className="fa-solid fa-lg md:fa-xl fa-cart-shopping hover:text-[#84BD00]" aria-hidden="true"></i>
                </button>

                <button
                    onClick={() => setMenu(true)}
                    aria-label="Open navigation menu"
                    aria-expanded={menu}
                    aria-controls="mobile-menu"
                    className='cursor-pointer'
                >
                    <i className="fa-solid fa-lg md:fa-xl fa-bars hover:text-[#84BD00]" aria-hidden="true"></i>
                </button>
            </div>
        </nav>

    )
}

export default Navbar