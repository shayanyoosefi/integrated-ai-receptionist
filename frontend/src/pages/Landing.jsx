import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Landing = () => {
  useEffect(() => {
    // Navigation scroll effect
    const handleScroll = () => {
      const nav = document.getElementById('navigation')
      if (window.scrollY > 50) {
        nav.classList.add('bg-black/80', 'backdrop-blur-xl', 'border-b', 'border-gray-800')
        nav.classList.remove('bg-transparent')
      } else {
        nav.classList.remove('bg-black/80', 'backdrop-blur-xl', 'border-b', 'border-gray-800')
        nav.classList.add('bg-transparent')
      }
    }

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn')
    const mobileMenu = document.getElementById('mobile-menu')
    
    const toggleMobileMenu = () => {
      mobileMenu.classList.toggle('hidden')
      const icon = mobileMenuBtn.querySelector('i')
      if (mobileMenu.classList.contains('hidden')) {
        icon.setAttribute('data-lucide', 'menu')
      } else {
        icon.setAttribute('data-lucide', 'x')
      }
      // Re-initialize Lucide icons
      if (window.lucide) {
        window.lucide.createIcons()
      }
    }

    // Smooth scrolling for navigation links
    const handleSmoothScroll = (e) => {
      e.preventDefault()
      const target = document.querySelector(e.target.getAttribute('href'))
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    }

    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1'
          entry.target.style.transform = 'translateY(0)'
        }
      })
    }, observerOptions)

    // Set up event listeners
    window.addEventListener('scroll', handleScroll)
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', toggleMobileMenu)
    }

    // Set up smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', handleSmoothScroll)
    })

    // Set up animations
    document.querySelectorAll('.animate-fade-in-up, .animate-fade-in-left, .animate-fade-in-right').forEach(el => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(30px)'
      observer.observe(el)
    })

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (mobileMenuBtn) {
        mobileMenuBtn.removeEventListener('click', toggleMobileMenu)
      }
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', handleSmoothScroll)
      })
    }
  }, [])

  return (
    <div className="min-h-screen text-slate-100">
      {/* Navigation */}
      <nav id="navigation" className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="text-2xl font-bold">
              CLOVER<span className="text-slate-400">AI</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-12">
              <a href="#features" className="text-sm text-slate-400 hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="text-sm text-slate-400 hover:text-white transition-colors">How It Works</a>
              <a href="#pricing" className="text-sm text-slate-400 hover:text-white transition-colors">Pricing</a>
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Link 
                to="/login" 
                className="btn-primary inline-block"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button id="mobile-menu-btn" className="md:hidden text-slate-100">
              <i data-lucide="menu" className="w-6 h-6"></i>
            </button>
          </div>

          {/* Mobile Menu */}
          <div id="mobile-menu" className="md:hidden pb-6 border-t border-slate-800 mt-2 pt-6 hidden">
            <div className="flex flex-col gap-6">
              <a href="#features" className="text-slate-400 hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="text-slate-400 hover:text-white transition-colors">How It Works</a>
              <a href="#pricing" className="text-slate-400 hover:text-white transition-colors">Pricing</a>
              <Link 
                to="/login" 
                className="btn-primary w-full text-center block"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div 
              className="animate-fade-in-left"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 border border-slate-800 rounded-full">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-sm text-slate-400">Now Available</span>
                </div>
              </div>

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-none">
                AI Voice
                <br />
                <span className="text-slate-400">for Clover</span>
              </h1>

              <p className="text-xl text-slate-300 mb-12 max-w-xl leading-relaxed">
                Transform your customer support with intelligent voice automation. 
                Seamlessly integrated with Clover POS for 24/7 customer engagement.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/login" 
                  className="btn-primary px-8 py-6 text-lg group flex items-center justify-center"
                >
                  Start Free Trial
                  <i data-lucide="arrow-right" className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"></i>
                </Link>
                
                <button className="btn-secondary px-8 py-6 text-lg">
                  Watch Demo
                </button>
              </div>
            </motion.div>

            {/* Right Content - Visual */}
            <motion.div 
              className="animate-fade-in-right relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative border border-slate-800 rounded-2xl p-8 bg-gradient-to-br from-slate-950 to-slate-900">
                {/* Status Bar */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-lg font-bold">
                      AI
                    </div>
                    <div>
                    <div className="text-sm font-semibold">Voice Assistant</div>
                    <div className="text-xs text-slate-400">Active Call</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-sm text-slate-400">Live</span>
                  </div>
                </div>

                {/* Waveform */}
                <div className="flex items-center justify-center gap-1 py-12">
                  {Array.from({ length: 24 }, (_, i) => (
                    <div 
                      key={i}
                      className="w-1 bg-white rounded-full waveform-bar" 
                      style={{ 
                        height: '8px',
                        animationDelay: `${i * 0.05}s`
                      }}
                    ></div>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-800">
                  <div>
                    <div className="text-2xl font-bold">98%</div>
                    <div className="text-xs text-gray-500">Accuracy</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">&lt;1s</div>
                    <div className="text-xs text-gray-500">Response</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">24/7</div>
                    <div className="text-xs text-gray-500">Available</div>
                  </div>
                </div>
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 border border-gray-800 rounded-xl p-6 bg-black">
                <div className="text-3xl font-bold mb-1">10K+</div>
                <div className="text-sm text-gray-500">Calls Handled</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 px-6" id="features">
        <div className="container mx-auto max-w-7xl">
          {/* Section Header */}
          <motion.div 
            className="mb-20 animate-fade-in-up"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-block mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-slate-800 rounded-full">
                <span className="text-sm text-slate-400">CAPABILITIES</span>
              </div>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Built for Scale
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl">
              Enterprise-grade features designed to handle high-volume customer interactions
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: 'brain', title: 'Advanced AI', desc: 'Natural language processing that understands context and intent' },
              { icon: 'zap', title: 'Instant Response', desc: 'Sub-second response times for seamless conversations' },
              { icon: 'shield', title: 'Enterprise Security', desc: 'Bank-grade encryption and compliance certifications' },
              { icon: 'clock', title: '24/7 Availability', desc: 'Never miss a customer call, day or night' },
              { icon: 'message-square', title: 'Natural Conversations', desc: 'Human-like interactions that build customer trust' },
              { icon: 'bar-chart-3', title: 'Analytics Dashboard', desc: 'Real-time insights into customer interactions' },
              { icon: 'globe', title: 'Multi-Language', desc: 'Support customers in their preferred language' },
              { icon: 'headphones', title: 'Live Support', desc: 'Expert team available to help you succeed' }
            ].map((feature, index) => (
              <motion.div 
                key={feature.title}
                className="group border border-gray-800 rounded-2xl p-8 h-full hover:border-gray-700 transition-all duration-300 animate-fade-in-up"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center mb-6 group-hover:bg-slate-800 transition-colors">
                  <i data-lucide={feature.icon} className="w-6 h-6"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-32 px-6 bg-slate-950" id="how-it-works">
        <div className="container mx-auto max-w-7xl">
          {/* Section Header */}
          <motion.div 
            className="mb-20 animate-fade-in-up"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-block mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-slate-800 rounded-full">
                <span className="text-sm text-slate-400">PROCESS</span>
              </div>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Simple Setup
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl">
              From integration to deployment in less than an hour
            </p>
          </motion.div>

          {/* Steps */}
          <div className="space-y-12">
            {[
              { number: '01', title: 'Connect', desc: 'Integrate with your Clover POS system in minutes using our simple setup wizard' },
              { number: '02', title: 'Configure', desc: 'Customize responses, set business hours, and train the AI on your specific needs' },
              { number: '03', title: 'Deploy', desc: 'Activate the voice assistant and start handling customer calls automatically' },
              { number: '04', title: 'Optimize', desc: 'Monitor performance and continuously improve with AI-powered insights' }
            ].map((step, index) => (
              <motion.div 
                key={step.number}
                className="grid md:grid-cols-12 gap-8 items-start animate-fade-in-up"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="md:col-span-2">
                  <div className="text-6xl font-bold text-slate-700">{step.number}</div>
                </div>
                <div className="md:col-span-10 border-t border-slate-800 pt-6">
                  <h3 className="text-3xl font-bold mb-4">{step.title}</h3>
                  <p className="text-slate-300 text-lg max-w-2xl">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-32 px-6">
        <div className="container mx-auto max-w-7xl">
          {/* Section Header */}
          <motion.div 
            className="mb-20 animate-fade-in-up"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-block mb-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-slate-800 rounded-full">
                <span className="text-sm text-slate-400">PERFORMANCE</span>
              </div>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Proven Results
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl">
              Real metrics from businesses using our AI voice assistant
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '98%', title: 'Customer Satisfaction', desc: 'Based on 10,000+ interactions' },
              { value: '< 1s', title: 'Average Response Time', desc: 'Faster than human agents' },
              { value: '24/7', title: 'Always Available', desc: '365 days a year' },
              { value: '50K+', title: 'Calls Per Month', desc: 'Across all customers' }
            ].map((stat, index) => (
              <motion.div 
                key={stat.title}
                className="border border-gray-800 rounded-2xl p-8 hover:border-gray-700 transition-colors animate-fade-in-up"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-5xl font-bold mb-4">{stat.value}</div>
                <div className="text-lg font-semibold mb-2">{stat.title}</div>
                <div className="text-sm text-gray-500">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6" id="pricing">
        <div className="container mx-auto max-w-7xl">
          <motion.div 
            className="animate-fade-in-up"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="border border-gray-800 rounded-3xl p-12 md:p-20 text-center bg-slate-950">
              {/* Badge */}
              <div className="inline-block mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 border border-slate-800 rounded-full">
                  <span className="text-sm text-slate-400">LIMITED OFFER</span>
                </div>
              </div>

              {/* Heading */}
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8">
                Start Your
                <br />
                Free Trial Today
              </h2>

              {/* Description */}
              <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-12">
                Experience the power of AI voice assistance with 30 days of unrestricted access
              </p>

              {/* Benefits */}
              <div className="flex flex-wrap justify-center gap-6 mb-12">
                {[
                  'No credit card required',
                  'Full feature access',
                  'Cancel anytime',
                  '24/7 support included'
                ].map((benefit, index) => (
                  <div key={benefit} className="flex items-center gap-2 text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-slate-900 flex items-center justify-center">
                      <i data-lucide="check" className="w-3 h-3"></i>
                    </div>
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Link 
                to="/login" 
                className="btn-primary px-10 py-7 text-xl group flex items-center justify-center mx-auto"
              >
                Get Started Free
                <i data-lucide="arrow-right" className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform"></i>
              </Link>

              {/* Subtext */}
              <p className="text-sm text-slate-400 mt-8">
                Join 500+ businesses already using Clover AI
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-gray-500 text-sm">
              © 2025 Clover AI Voice Assistant. All rights reserved.
            </div>
            <div className="flex gap-8 text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
