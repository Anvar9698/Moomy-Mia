import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Star, Plus, ShoppingCart, Clock } from 'lucide-react'

const Dashboard = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  
  const categories = ['All', 'Pasta', 'Pizza', 'Antipasti', 'Desserts']
  
  const menuItems = [
    {
      id: 1,
      title: 'Classic Margherita',
      category: 'Pizza',
      price: 18.00,
      rating: 4.9,
      time: '20-30 min',
      image: '/pizza.png'
    },
    {
      id: 2,
      title: 'Authentic Carbonara',
      category: 'Pasta',
      price: 22.00,
      rating: 4.8,
      time: '15-25 min',
      image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 3,
      title: 'Truffle Tagliatelle',
      category: 'Pasta',
      price: 28.00,
      rating: 5.0,
      time: '25-35 min',
      image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 4,
      title: 'Burrata & Heirloom',
      category: 'Antipasti',
      price: 16.00,
      rating: 4.7,
      time: '10-15 min',
      image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 5,
      title: 'Tiramisu Classico',
      category: 'Desserts',
      price: 12.00,
      rating: 4.9,
      time: '5-10 min',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400'
    }
  ]

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory)

  return (
    <div className="container py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2">Welcome to Mommy Mia</h1>
          <p className="text-on-surface-variant">What authentic Italian dish are you craving today?</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-4">
          <div className="relative flex-grow md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
            <input 
              type="text" 
              placeholder="Search for dishes..."
              className="w-full pl-12 pr-4 py-3 bg-surface-container border border-outline/10 rounded-xl focus:border-primary focus:outline-none"
            />
          </div>
          <button className="p-3 bg-surface-container rounded-xl text-primary border border-outline/10">
            <Filter size={24} />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-3 rounded-full font-bold whitespace-nowrap transition-all ${
              activeCategory === cat 
              ? 'bg-primary text-white shadow-lg shadow-primary/20' 
              : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredItems.map((item) => (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            key={item.id}
            className="glass group rounded-2xl overflow-hidden hover:shadow-xl transition-all"
          >
            <div className="relative h-56 overflow-hidden">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold text-primary">
                <Star size={14} fill="currentColor" className="text-secondary" />
                {item.rating}
              </div>
            </div>
            
            <div className="p-6">
              <span className="text-xs font-bold text-secondary uppercase tracking-widest">{item.category}</span>
              <h3 className="text-xl font-bold mt-1 mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
              
              <div className="flex items-center gap-4 text-on-surface-variant text-sm mb-6">
                <div className="flex items-center gap-1">
                  <Clock size={14} />
                  {item.time}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">${item.price.toFixed(2)}</span>
                <button className="btn-primary p-3 rounded-xl">
                  <Plus size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Promotions */}
      <div className="mt-20 bg-primary-container rounded-3xl p-12 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-lg">
          <h2 className="text-4xl font-bold mb-4 text-white">Join our Famiglia</h2>
          <p className="text-white/80 mb-8 text-lg">
            Get exclusive access to seasonal secret menus and authentic cooking tips from our chefs. Plus, enjoy 15% off your first order!
          </p>
          <button className="bg-secondary text-white px-8 py-4 rounded-xl font-bold hover:bg-secondary-container transition-all flex items-center gap-2">
            Claim Your Offer <ArrowRight size={20} />
          </button>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-white/10 skew-x-12 translate-x-1/2"></div>
      </div>
    </div>
  )
}

const ArrowRight = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
)

export default Dashboard
