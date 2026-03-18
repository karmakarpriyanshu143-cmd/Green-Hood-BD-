/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Leaf, 
  MessageCircle, 
  Truck, 
  ShieldCheck, 
  Star, 
  Instagram, 
  Facebook, 
  Phone,
  ArrowRight,
  BookOpen,
  Heart,
  X,
  ShoppingBag,
  Trash2,
  Music
} from 'lucide-react';

const WHATSAPP_NUMBER = "8801715645365";
const BRAND_LOGO = "https://storage.googleapis.com/demo-images-bucket/greenroot-logo.png"; // Using the uploaded logo

const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

const products = [
  {
    id: 1,
    name: "Dragon Fruit Tree",
    price: "250 BDT",
    image: "https://picsum.photos/seed/dragonfruit/600/800",
    description: "High-yielding variety, perfect for rooftop gardens."
  },
  {
    id: 2,
    name: "Mango Tree",
    price: "300 BDT",
    image: "https://picsum.photos/seed/mango/600/800",
    description: "Sweet and juicy Amropali variety sapling."
  },
  {
    id: 3,
    name: "Lemon Tree",
    price: "150 BDT",
    image: "https://picsum.photos/seed/lemon/600/800",
    description: "Seedless lemon tree, bears fruit all year round."
  }
];

const reviews = [
  {
    id: 1,
    name: "Arif Ahmed",
    text: "Very healthy plants, highly recommended. The packaging was excellent.",
    rating: 5
  },
  {
    id: 2,
    name: "Nusrat Jahan",
    text: "Fast delivery and good packaging. The lemon tree is already blooming!",
    rating: 5
  }
];

const blogPosts = [
  {
    id: 1,
    title: "ড্রাগন ফল গাছের যত্ন নেওয়ার সঠিক নিয়ম",
    excerpt: "ড্রাগন গাছ সহজে বড় হলেও ভালো ফলনের জন্য বিশেষ যত্নের প্রয়োজন। পানি, মাটি ও রোদের সঠিক ব্যবহার সম্পর্কে জানুন।",
    image: "https://picsum.photos/seed/dragon-care/800/600",
    category: "যত্ন গাইড"
  },
  {
    id: 2,
    title: "বাংলাদেশে আম চাষের সেরা পদ্ধতি",
    excerpt: "আম বাংলাদেশের ফলের রাজা। চারা রোপণের সঠিক সময় এবং বর্ষাকালে চারার সুরক্ষা সম্পর্কে বিস্তারিত জানুন।",
    image: "https://picsum.photos/seed/mango-care/800/600",
    category: "চাষ পদ্ধতি"
  },
  {
    id: 3,
    title: "বাড়ির বাগানে জৈব উপায়ে পোকা দমন",
    excerpt: "ক্ষতিকারক রাসায়নিক ছাড়াই আপনার গাছকে রাখুন সুস্থ। সাধারণ পোকা দমনে সহজ ও কার্যকরী জৈব পদ্ধতি জানুন।",
    image: "https://picsum.photos/seed/pest-control/800/600",
    category: "জৈব বাগান"
  }
];

export default function App() {
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Load wishlist from localStorage
  useEffect(() => {
    const savedWishlist = localStorage.getItem('greenroot_wishlist');
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error("Failed to parse wishlist", e);
      }
    }
  }, []);

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('greenroot_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  const wishlistItems = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col">
      {/* Wishlist Sidebar */}
      <AnimatePresence>
        {isWishlistOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-brand-green text-white">
                <div className="flex items-center gap-3">
                  <Heart fill="white" size={24} />
                  <h2 className="text-xl font-bold">My Wishlist ({wishlist.length})</h2>
                </div>
                <button 
                  onClick={() => setIsWishlistOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-6">
                {wishlistItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                      <Heart size={40} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Your wishlist is empty</h3>
                      <p className="text-slate-500 text-sm">Save the plants you love for later!</p>
                    </div>
                    <button 
                      onClick={() => setIsWishlistOpen(false)}
                      className="text-brand-green font-bold text-sm hover:underline"
                    >
                      Browse Collection
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {wishlistItems.map(item => (
                      <div key={item.id} className="flex gap-4 group">
                        <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 border border-slate-100">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow flex flex-col justify-between py-1">
                          <div>
                            <h4 className="font-bold text-slate-900">{item.name}</h4>
                            <p className="text-brand-green font-bold text-sm">{item.price}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <a 
                              href={getWhatsAppLink(`Hello GreenRoot BD! I am interested in buying the ${item.name} (${item.price}) from my wishlist.`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs bg-brand-green text-white px-3 py-1.5 rounded-lg font-bold hover:bg-opacity-90 transition-all"
                            >
                              Order Now
                            </a>
                            <button 
                              onClick={() => toggleWishlist(item.id)}
                              className="text-slate-400 hover:text-red-500 transition-colors"
                              title="Remove from wishlist"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {wishlistItems.length > 0 && (
                <div className="p-6 border-t border-slate-100 bg-slate-50">
                  <a 
                    href={getWhatsAppLink(`Hello GreenRoot BD! I have ${wishlist.length} items in my wishlist that I'm interested in: ${wishlistItems.map(i => i.name).join(', ')}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-brand-green text-white py-4 rounded-xl flex items-center justify-center gap-2 font-bold hover:bg-opacity-90 transition-all shadow-lg shadow-brand-green/20"
                  >
                    <MessageCircle size={20} />
                    Inquire All via WhatsApp
                  </a>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* Top Bar */}
      <div className="bg-brand-green text-white py-2 text-center text-[10px] sm:text-xs font-medium tracking-wider uppercase">
        🇧🇩 সারা বাংলাদেশে ৬৪ জেলায় হোম ডেলিভারি | Home Delivery in 64 Districts
      </div>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
              <img 
                src="https://storage.googleapis.com/demo-images-bucket/greenroot-logo.png" 
                alt="GreenRoot BD Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold tracking-tight text-brand-green leading-none">GreenRoot BD</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-medium mt-1">Grow Your Green Life</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#home" className="hover:text-brand-green transition-colors">হোম</a>
            <a href="#products" className="hover:text-brand-green transition-colors">গাছসমূহ</a>
            <a href="#blog" className="hover:text-brand-green transition-colors">যত্ন ও পরামর্শ</a>
            <a href="#reviews" className="hover:text-brand-green transition-colors">রিভিউ</a>
            <div className="flex items-center gap-3 border-l border-slate-200 pl-8">
              <a 
                href="https://facebook.com/greenhoodbd" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-slate-400 hover:text-brand-green transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a 
                href="https://instagram.com/greenhoodbd" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-slate-400 hover:text-brand-green transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="https://tiktok.com/@greenrootbd" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-slate-400 hover:text-brand-green transition-colors"
              >
                <svg 
                  viewBox="0 0 24 24" 
                  width="18" 
                  height="18" 
                  fill="currentColor" 
                  className="transition-colors"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
                </svg>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsWishlistOpen(true)}
                className="relative p-2 text-slate-600 hover:text-brand-green transition-colors"
              >
                <Heart size={22} className={wishlist.length > 0 ? 'fill-brand-green text-brand-green' : ''} />
                {wishlist.length > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {wishlist.length}
                  </span>
                )}
              </button>
              <a 
                href={getWhatsAppLink("Hello GreenRoot BD! I would like to order some trees.")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-green text-white px-5 py-2.5 rounded-full flex items-center gap-2 hover:bg-opacity-90 transition-all shadow-md shadow-brand-green/20"
              >
                <MessageCircle size={18} />
                Order Now
              </a>
            </div>
          </nav>

          <button className="md:hidden text-slate-600">
            <Phone size={24} />
          </button>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home" className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://picsum.photos/seed/nursery/1920/1080?grayscale" 
              alt="Lush green nursery" 
              className="w-full h-full object-cover opacity-20"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-light via-brand-light/80 to-transparent"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <span className="inline-block px-4 py-1.5 bg-brand-green/10 text-brand-green rounded-full text-xs font-semibold uppercase tracking-wider mb-6">
                Premium Plant Nursery
              </span>
              <h2 className="text-5xl sm:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
                আপনার বাগানের জন্য <br />
                <span className="text-brand-green italic">সেরা গাছসমূহ</span>
              </h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-lg">
                আপনার বারান্দা বা ছাদ বাগান সাজান আমাদের সুস্থ ও সবল চারাগাছ দিয়ে। 
                বাংলাদেশের আবহাওয়ার উপযোগী করে তৈরি।
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a 
                  href="#products"
                  className="bg-brand-green text-white px-8 py-4 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-xl shadow-brand-green/20"
                >
                  Shop Collection
                  <ArrowRight size={20} />
                </a>
                <div className="flex items-center gap-4 px-6 py-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                  <Truck className="text-brand-green" />
                  <div className="text-sm">
                    <p className="font-bold text-slate-900">Cash On Delivery</p>
                    <p className="text-slate-500">All Bangladesh Delivery</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-8 pt-8 border-t border-slate-200">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-600">
                  <span className="font-bold text-slate-900">1,200+</span> Happy Gardeners
                </p>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative floating image for desktop */}
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block absolute right-[-5%] top-1/2 -translate-y-1/2 w-[45%] h-[70%] rounded-l-[100px] overflow-hidden shadow-2xl"
          >
            <img 
              src="https://picsum.photos/seed/plants-hero/1200/1600" 
              alt="Plants" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </section>

        {/* Product Section */}
        <section id="products" className="py-16 bg-brand-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">আমাদের সেরা কালেকশন</h2>
              <p className="text-slate-600 max-w-xl mx-auto">বাংলাদেশের আবহাওয়ায় সহজে বেড়ে ওঠে এমন সব উন্নত জাতের চারাগাছ।</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
              {products.map((product) => (
                <motion.div 
                  key={product.id}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-slate-100"
                >
                  <div className="aspect-square overflow-hidden relative group">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <button 
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-2 left-2 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 transition-all shadow-sm z-10"
                    >
                      <Heart 
                        size={16} 
                        className={wishlist.includes(product.id) ? 'fill-red-500 text-red-500 scale-110' : 'transition-transform active:scale-125'} 
                      />
                    </button>
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full text-[8px] font-bold text-red-600 border border-red-100 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-red-600 animate-pulse"></span>
                      Only 5 left
                    </div>
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="mb-1">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 line-clamp-1">{product.name}</h3>
                      <span className="text-brand-green font-bold text-sm sm:text-base">{product.price}</span>
                    </div>
                    <p className="text-slate-500 text-[10px] sm:text-xs mb-4 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                    <a 
                      href={getWhatsAppLink(`Hello GreenRoot BD! I am interested in buying the ${product.name} (${product.price}). Please let me know the details.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-brand-green text-white py-2.5 rounded-lg flex items-center justify-center gap-1.5 text-xs font-bold hover:bg-opacity-90 transition-all"
                    >
                      <MessageCircle size={14} />
                      Order
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-10 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {[
                { icon: <Truck size={20} />, title: "Fast Delivery", desc: "Safe packaging & quick delivery across BD" },
                { icon: <ShieldCheck size={20} />, title: "Healthy Plants", desc: "100% disease-free & high-yield varieties" },
                { icon: <Star size={20} />, title: "Expert Support", desc: "Free gardening advice for all customers" }
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 rounded-xl hover:bg-brand-light transition-colors group border border-slate-50">
                  <div className="w-10 h-10 rounded-lg bg-brand-green/10 text-brand-green flex items-center justify-center shrink-0 group-hover:bg-brand-green group-hover:text-white transition-all">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 leading-none mb-1">{feature.title}</h4>
                    <p className="text-slate-500 text-[11px] leading-tight">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section id="reviews" className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
              <div className="max-w-xl">
                <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">What Our Customers Say</h2>
                <p className="text-slate-600">Join hundreds of satisfied customers who have started their green journey with us.</p>
              </div>
              <div className="flex items-center gap-2 bg-brand-light px-4 py-2 rounded-full">
                <div className="flex text-yellow-400">
                  {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <span className="text-sm font-bold text-slate-900">4.9/5 Rating</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {reviews.map((review) => (
                <div key={review.id} className="p-10 rounded-3xl bg-brand-light border border-slate-100 relative">
                  <div className="flex text-yellow-400 mb-6">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={20} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-xl text-slate-700 italic mb-8 leading-relaxed">
                    "{review.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                      <img src={`https://picsum.photos/seed/reviewer${review.id}/100/100`} alt={review.name} referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{review.name}</p>
                      <p className="text-xs text-slate-500 uppercase tracking-widest">Verified Buyer</p>
                    </div>
                  </div>
                  <div className="absolute top-10 right-10 opacity-10">
                    <Star size={80} fill="currentColor" className="text-brand-green" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Blog & Care Guide Section */}
        <section id="blog" className="py-24 bg-brand-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">গাছের যত্ন ও পরামর্শ</h2>
              <p className="text-slate-600 max-w-xl mx-auto">বাংলাদেশের আবহাওয়ায় আপনার গাছের সঠিক যত্নে আমাদের বিশেষজ্ঞ পরামর্শ।</p>
            </div>

            {/* Featured Article */}
            <div className="mb-16">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-slate-100 flex flex-col lg:flex-row"
              >
                <div className="lg:w-1/2 h-[300px] lg:h-auto overflow-hidden">
                  <img 
                    src={blogPosts[1].image} 
                    alt={blogPosts[1].title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <span className="inline-block px-3 py-1 bg-brand-green/10 text-brand-green rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                    সেরা আর্টিকেল
                  </span>
                  <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                    {blogPosts[1].title}
                  </h3>
                  <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                    {blogPosts[1].excerpt}
                  </p>
                  <a 
                    href="#" 
                    className="inline-flex items-center gap-2 text-brand-green font-bold text-lg hover:gap-3 transition-all"
                  >
                    পুরো গাইড পড়ুন <ArrowRight size={20} />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Other Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.filter((_, i) => i !== 1).map((post) => (
                <motion.div 
                  key={post.id}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <span className="text-xs font-bold text-brand-green uppercase tracking-widest mb-3">
                      {post.category}
                    </span>
                    <h4 className="text-xl font-bold text-slate-900 mb-4 leading-snug">
                      {post.title}
                    </h4>
                    <p className="text-slate-500 text-sm mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto">
                      <a href="#" className="text-brand-green font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                        আরও পড়ুন <ArrowRight size={16} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {/* Care Guide Quick Links Card */}
              <div className="bg-brand-green rounded-3xl p-8 text-white flex flex-col justify-between">
                <div>
                  <BookOpen size={40} className="mb-6 opacity-80" />
                  <h4 className="text-2xl font-bold mb-4">ব্যক্তিগত পরামর্শ প্রয়োজন?</h4>
                  <p className="text-brand-light/80 text-sm mb-6">
                    আপনার বাগান নিয়ে যেকোনো প্রশ্নের সমাধানে আমাদের বিশেষজ্ঞরা প্রস্তুত।
                  </p>
                </div>
                <a 
                  href={getWhatsAppLink("Hello! I have some questions about caring for my plants. Can you provide some expert advice?")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-brand-green py-3 rounded-xl text-center font-bold hover:bg-brand-light transition-colors"
                >
                  বিশেষজ্ঞের পরামর্শ নিন
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-brand-green rounded-[40px] p-8 md:p-20 text-center text-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-64 h-64 rounded-full bg-white blur-3xl"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 rounded-full bg-white blur-3xl"></div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                  আপনার বাগানকে সবুজে <br className="hidden md:block" /> সাজাতে প্রস্তুত তো?
                </h2>
                <p className="text-brand-light/80 text-lg mb-12 max-w-2xl mx-auto">
                  আপনার জায়গার জন্য কোন গাছটি সেরা হবে তা জানতে আজই আমাদের সাথে যোগাযোগ করুন। 
                  আমরা সারা বাংলাদেশে সুস্থ চারা পৌঁছে দিই।
                </p>
                <a 
                  href={getWhatsAppLink("Hello! I need a free consultation for my garden. Can you help me choose the right trees?")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white text-brand-green px-10 py-5 rounded-2xl text-xl font-bold hover:bg-brand-light transition-all shadow-2xl shadow-black/20"
                >
                  <MessageCircle size={24} />
                  Chat with Expert
                </a>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white rounded-full p-1">
                  <img 
                    src="https://storage.googleapis.com/demo-images-bucket/greenroot-logo.png" 
                    alt="GreenRoot BD Logo" 
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h1 className="text-2xl font-bold tracking-tight">GreenRoot BD</h1>
              </div>
              <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
                Premium plant nursery providing the healthiest trees of all varieties and gardening supplies across Bangladesh. 
                Dedicated to making every home greener.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://facebook.com/greenhoodbd" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-green transition-colors"
                >
                  <Facebook size={20} />
                </a>
                <a 
                  href="https://instagram.com/greenhoodbd" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-green transition-colors"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="https://tiktok.com/@greenrootbd" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-green transition-colors"
                >
                  <svg 
                    viewBox="0 0 24 24" 
                    width="20" 
                    height="20" 
                    fill="currentColor"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#home" className="hover:text-white transition-colors">হোম</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">গাছসমূহ</a></li>
                <li><a href="#blog" className="hover:text-white transition-colors">যত্ন ও পরামর্শ</a></li>
                <li><a href="#reviews" className="hover:text-white transition-colors">রিভিউ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Contact Us</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-brand-green" />
                  +880 1715 645365
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle size={18} className="text-brand-green" />
                  WhatsApp Support
                </li>
                <li className="flex items-center gap-3">
                  <Truck size={18} className="text-brand-green" />
                  Nationwide Delivery
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-10 border-t border-slate-800 text-center text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} GreenRoot BD | All Bangladesh Delivery</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp for Mobile */}
      <a 
        href={getWhatsAppLink("Hello GreenRoot BD! I have a question about your trees.")}
        target="_blank"
        rel="noopener noreferrer"
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl z-50 animate-bounce"
      >
        <MessageCircle size={30} />
      </a>
    </div>
  );
}
