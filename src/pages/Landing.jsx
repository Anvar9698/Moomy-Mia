import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Star, Clock, Heart } from 'lucide-react'
import WheatDivider from '../components/WheatDivider'

const Landing = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary font-bold tracking-widest text-sm mb-4 block">AUTHENTIC NATIONAL ROOTS</span>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Handmade Pasta, <br />
              <span className="text-primary/70">Heartfelt Traditions.</span>
            </h1>
            <p className="text-lg text-on-surface-variant mb-10 max-w-lg">
              Experience the soul of Italy through every bite. Authentic recipes passed down through generations, crafted with fresh seasonal ingredients.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="btn-primary px-8 py-4 text-lg">
                Order Now <ArrowRight size={20} />
              </button>
              <button className="btn-secondary px-8 py-4 text-lg">
                Explore Menu
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img src="/hero_pasta.png" alt="Handmade Tagliatelle" className="w-full h-[600px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
            {/* Floating Card */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 glass p-6 rounded-xl shadow-lg max-w-[200px]"
            >
              <div className="flex gap-1 text-secondary mb-2">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="font-bold text-primary">Best Italian in Town</p>
              <p className="text-xs text-on-surface-variant">"The Carbonara is life-changing. No cream, just perfection!"</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <WheatDivider />

      {/* Specialties */}
      <section className="py-24 bg-surface-container/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Specialties</h2>
            <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Classic Margherita", 
                desc: "San Marzano tomatoes, buffalo mozzarella, fresh basil, and extra virgin olive oil.",
                price: "$18"
              },
              { 
                title: "Authentic Carbonara", 
                desc: "Just eggs, Pecorino Romano, guanciale, and cracked black pepper.",
                price: "$22"
              },
              { 
                title: "Truffle Tagliatelle", 
                desc: "Wild mushrooms and aged Parmigiano Reggiano. Limited-time delicacy.",
                price: "$28"
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="glass p-8 rounded-2xl"
              >
                <div className="h-48 bg-surface-container rounded-xl mb-6 flex items-center justify-center text-primary/20">
                  {/* Placeholder for food images */}
                  <Heart size={48} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-on-surface-variant mb-6 text-sm">
                  {item.desc}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-secondary">{item.price}</span>
                  <button className="p-2 bg-primary text-white rounded-full hover:bg-primary-container">
                    <ArrowRight size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24">
        <div className="container grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container h-64 rounded-2xl"></div>
              <div className="bg-surface-container h-64 rounded-2xl mt-8"></div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl font-bold mb-8">Authentic National Roots</h2>
            <p className="text-on-surface-variant mb-6">
              Born in the heart of Tuscany and brought to your doorstep, Mommy Mia is more than a kitchen—it's a legacy. We believe that true Italian food doesn't come from a recipe book, but from the rhythm of the seasons and the warmth of a shared table.
            </p>
            <p className="text-on-surface-variant mb-10">
              Every strand of pasta is hand-rolled, and every sauce is simmered for hours using only imported San Marzano tomatoes and locally sourced organic greens.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary h-fit">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Fast Delivery</h4>
                  <p className="text-sm text-on-surface-variant">Hot & fresh in 30 mins</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="p-3 bg-secondary/10 rounded-xl text-secondary h-fit">
                  <Heart size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Made with Love</h4>
                  <p className="text-sm text-on-surface-variant">Traditional recipes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing
