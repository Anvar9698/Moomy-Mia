import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ShoppingCart, User, Menu as MenuIcon, X, LogOut } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { auth } from '../firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'

const Layout = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [user, setUser] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })
    return () => unsubscribe()
  }, [])

  const handleLogout = async () => {
    await signOut(auth)
    navigate('/auth')
  }
  const isAuthPage = location.pathname === '/auth'

  return (
    <div className="min-h-screen flex flex-col">
      {!isAuthPage && (
        <header className="glass sticky top-0 z-50">
          <nav className="container flex items-center justify-between h-20">
            <Link to="/" className="text-2xl font-bold tracking-tight text-primary font-headline">
              MOMMY MIA
            </Link>
            
            <div className="hidden md:flex items-center gap-8 font-medium text-on-surface-variant">
              <Link to="/" className="hover:text-primary">Home</Link>
              <Link to="/dashboard" className="hover:text-primary">Menu</Link>
              <Link to="/dashboard" className="hover:text-primary">Orders</Link>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="p-2 hover:bg-surface-container rounded-full text-primary relative"
              >
                <ShoppingCart size={24} />
                <span className="absolute top-0 right-0 w-4 h-4 bg-secondary text-white text-[10px] flex items-center justify-center rounded-full">2</span>
              </button>
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="hidden md:block text-sm font-bold text-primary">Ciao, {user.displayName || 'Famiglia'}</span>
                  <button 
                    onClick={handleLogout}
                    className="p-2 hover:bg-surface-container rounded-full text-secondary"
                    title="Logout"
                  >
                    <LogOut size={24} />
                  </button>
                </div>
              ) : (
                <Link to="/auth" className="p-2 hover:bg-surface-container rounded-full text-primary">
                  <User size={24} />
                </Link>
              )}
              <button className="md:hidden p-2 hover:bg-surface-container rounded-full text-primary">
                <MenuIcon size={24} />
              </button>
            </div>
          </nav>
        </header>
      )}
      
      <main className="flex-grow">
        {children}
      </main>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold font-headline">Your Order</h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-surface-container rounded-full">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto space-y-6">
                <div className="flex gap-4">
                  <div className="w-20 h-20 bg-surface-container rounded-xl overflow-hidden">
                    <img src="/pizza.png" alt="Pizza" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-bold">Classic Margherita</h4>
                    <p className="text-sm text-on-surface-variant mb-2">Large · $18.00</p>
                    <div className="flex items-center gap-3">
                      <button className="w-6 h-6 border border-outline/20 rounded-full flex items-center justify-center text-sm">-</button>
                      <span className="text-sm font-bold">1</span>
                      <button className="w-6 h-6 border border-outline/20 rounded-full flex items-center justify-center text-sm">+</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-outline/10 pt-8 mt-8">
                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span className="font-bold">$18.00</span>
                </div>
                <div className="flex justify-between mb-6">
                  <span>Delivery</span>
                  <span className="font-bold">$2.50</span>
                </div>
                <div className="flex justify-between text-xl font-bold mb-8">
                  <span>Total</span>
                  <span>$20.50</span>
                </div>
                <button className="btn-primary w-full py-4 justify-center text-lg">
                  Checkout
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {!isAuthPage && (
        <footer className="bg-surface-container py-12 mt-20">
          <div className="container grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <h3 className="text-xl font-bold mb-4">MOMMY MIA</h3>
              <p className="text-on-surface-variant max-w-sm">
                Experience the soul of Italy through every bite. Authentic recipes passed down through generations.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-on-surface-variant">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/dashboard">Menu</Link></li>
                <li><Link to="/auth">Sign In</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <ul className="space-y-2 text-on-surface-variant">
                <li>Instagram</li>
                <li>Facebook</li>
                <li>Twitter</li>
              </ul>
            </div>
          </div>
          <div className="container border-t border-outline/10 mt-12 pt-8 text-center text-sm text-on-surface-variant">
            © 2024 Mommy Mia. Authentic Italian Kitchen.
          </div>
        </footer>
      )}
    </div>
  )
}

export default Layout
