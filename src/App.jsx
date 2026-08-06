import React, { useState, useEffect } from 'react'
import './App.css'

// SVG Icon Components for maximum portability and no bundle bloating
const SunIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
)

const MoonIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
)

const ShieldIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 9.7a1 1 0 0 1-.68 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 .76-.97l8-2a1 1 0 0 1 .48 0l8 2A1 1 0 0 1 20 6v7z"/></svg>
)

const HeartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
)

const AwardIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg>
)

const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
)

const GiftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5A4.5 4.5 0 0 1 12 8a4.5 4.5 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>
)

const InfoIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
)

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
)

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
)

const MapPinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
)

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
)

const ChevronDownIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
)

const CheckCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
)

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/></svg>
)

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
)

const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
)

function App() {
  const [theme, setTheme] = useState('dark')
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('volunteer')
  const [toastMessage, setToastMessage] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // Volunteer Form State
  const [volunteerForm, setVolunteerForm] = useState({
    name: '',
    phone: '',
    email: '',
    area: '',
    availability: 'weekends',
    message: ''
  })
  
  // Donor Form State
  const [donorForm, setDonorForm] = useState({
    name: '',
    phone: '',
    foodType: '',
    quantity: '',
    address: '',
    pickupTime: ''
  })

  // FAQ Active Index State
  const [activeFaq, setActiveFaq] = useState(null)

  // Track scrolling to adjust navbar style
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Manage Dark/Light theme attribute on HTML element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  // Handle Form Input Changes
  const handleVolunteerChange = (e) => {
    const { name, value } = e.target
    setVolunteerForm(prev => ({ ...prev, [name]: value }))
  }

  const handleDonorChange = (e) => {
    const { name, value } = e.target
    setDonorForm(prev => ({ ...prev, [name]: value }))
  }

  // Handle Form Submissions
  const handleVolunteerSubmit = async (e) => {
    e.preventDefault()
    if (!volunteerForm.name || !volunteerForm.phone || !volunteerForm.area) {
      alert('Please fill out the required fields.')
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch('http://localhost:5000/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'volunteer', data: volunteerForm })
      })

      const result = await response.json()

      if (response.ok) {
        setToastMessage('Success! Welcome to the Robin Hood Army. Details sent to atulraaz0101@gmail.com!')
        localStorage.setItem('rha_volunteer_registered', JSON.stringify(volunteerForm))
        
        // Reset form
        setVolunteerForm({
          name: '',
          phone: '',
          email: '',
          area: '',
          availability: 'weekends',
          message: ''
        })
      } else {
        throw new Error(result.error || 'Server error occurred')
      }
    } catch (err) {
      console.error(err)
      alert('Could not submit form. Please ensure the backend server is running ("npm run server") and SMTP credentials are set in .env!')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setToastMessage(null), 5000)
    }
  }

  const handleDonorSubmit = async (e) => {
    e.preventDefault()
    if (!donorForm.name || !donorForm.phone || !donorForm.foodType || !donorForm.quantity || !donorForm.address) {
      alert('Please fill out the required fields.')
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch('http://localhost:5000/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'donor', data: donorForm })
      })

      const result = await response.json()

      if (response.ok) {
        setToastMessage('Thank you! Pickup request sent. Details emailed to atulraaz0101@gmail.com!')
        localStorage.setItem('rha_donor_registered', JSON.stringify(donorForm))
        
        // Reset form
        setDonorForm({
          name: '',
          phone: '',
          foodType: '',
          quantity: '',
          address: '',
          pickupTime: ''
        })
      } else {
        throw new Error(result.error || 'Server error occurred')
      }
    } catch (err) {
      console.error(err)
      alert('Could not submit request. Please ensure the backend server is running ("npm run server") and SMTP credentials are set in .env!')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setToastMessage(null), 5000)
    }
  }

  const toggleFaq = (index) => {
    setActiveFaq(prev => prev === index ? null : index)
  }

  const faqs = [
    {
      q: "What is the Robin Hood Army (RHA)?",
      a: "The Robin Hood Army is a zero-funds, volunteer-based organization that gets surplus food from restaurants and communities to serve the less fortunate. Our 'Robins' are citizens from all walks of life who dedicate their time to making a difference."
    },
    {
      q: "Does RHA accept financial donations?",
      a: "No. The Robin Hood Army is strictly a zero-funds organization. We do not accept money or financial donations under any circumstances. We only accept your time/volunteering and physical food donations."
    },
    {
      q: "Who can volunteer, and what is the time commitment?",
      a: "Anyone with a spirit to serve can join! There is no minimum time commitment. You can choose to help during weekly distribution drives, academy teaching sessions, or special mega-drives based on your availability."
    },
    {
      q: "I run a restaurant in Agra. How can I partner with you?",
      a: "We welcome restaurant partners! If you regularly have surplus fresh food or want to cook meals for distribution, you can register as a food donor using our form below. A local Robin will contact you to set up a regular coordination system."
    },
    {
      q: "Where does the food go, and is hygiene maintained?",
      a: "We distribute food in local slums, shelter homes, outside hospitals, and to homeless individuals across Agra. Hygiene is our top priority: volunteers check the freshness and quality of food before distributing it."
    }
  ]

  const stats = [
    { num: "50,000+", label: "Meals Served in Agra" },
    { num: "350+", label: "Active Robins" },
    { num: "40+", label: "Partner Restaurants" },
    { num: "15+", label: "Local Slum Chapters" }
  ]

  const features = [
    {
      icon: <ShieldIcon />,
      title: "Zero-Funds Model",
      desc: "We do not accept monetary donations. RHA functions purely on the dedication of local volunteers donating time and surplus food."
    },
    {
      icon: <HeartIcon />,
      title: "Real-time Impact",
      desc: "Our volunteers route fresh, untouched surplus meals directly from celebrations, households, and cafes to underprivileged families within hours."
    },
    {
      icon: <AwardIcon />,
      title: "Robin Hood Academy",
      desc: "Beyond feeding, we bridge the education gap by conducting regular basic curriculum and moral education classes for kids in slum areas."
    }
  ]

  const drives = [
    {
      tag: "Feeding Drive",
      title: "Weekly Food Distribution",
      desc: "Robins gather every Sunday to distribute fresh surplus food and home-cooked meals to slum clusters near Tajganj, Sikandra, and Agra Cantt.",
      location: "Agra Slum Clusters",
      schedule: "Every Sunday, 11:00 AM"
    },
    {
      tag: "Academy Drive",
      title: "Robin Hood Academy Agra",
      desc: "Providing basic mathematics, language, and civic lessons to young children, aiming to enroll them into local municipal schools.",
      location: "Sanjay Place & Kamla Nagar Centres",
      schedule: "Saturdays & Sundays"
    }
  ]

  return (
    <div className="rha-app">
      {/* Navigation Header */}
      <nav className={`navbar glass ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#" className="logo">
            <span>RHA</span><span className="logo-accent">Agra</span>
          </a>
          
          <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <li><a href="#" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
            <li><a href="#mission" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Our Mission</a></li>
            <li><a href="#drives" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Active Drives</a></li>
            <li><a href="#involve" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Get Involved</a></li>
            <li><a href="#faqs" className="nav-link" onClick={() => setMobileMenuOpen(false)}>FAQs</a></li>
          </ul>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <a href="#involve" className="btn btn-primary">Join Us</a>
            <button className="menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="container hero-grid">
          <div className="hero-content animate-fade-in">
            <div className="badge">
              <ShieldIcon /> Zero-Funds Volunteer Movement
            </div>
            <h1 className="hero-title">
              Shedding Hunger, Sharing Hope in <span>Agra</span>
            </h1>
            <p className="hero-desc">
              We gather surplus food from restaurants, weddings, and local communities to feed the less fortunate in Agra. Built entirely on volunteer power, zero money accepted.
            </p>
            <div className="hero-ctas">
              <a href="#involve" className="btn btn-accent" onClick={() => setActiveTab('volunteer')}>Volunteer (Join the Pack)</a>
              <a href="#involve" className="btn btn-secondary" onClick={() => setActiveTab('donor')}>Donate Surplus Food</a>
            </div>
          </div>
          
          <div className="hero-illustration">
            <div className="hero-bg-glow"></div>
            <img 
              src="/rha_hero_illustration.png" 
              alt="Robin Hood Army Volunteers sharing food" 
              className="hero-image"
            />
          </div>
        </div>

        {/* Stats Dashboard */}
        <div className="container stats-banner">
          <div className="stats-grid glass">
            {stats.map((stat, idx) => (
              <div className="stat-card" key={idx}>
                <div className="stat-number">{stat.num}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Mission & Core Values Section */}
      <section className="section" id="mission">
        <div className="container">
          <div className="section-header">
            <div className="badge"><HeartIcon /> How RHA Works</div>
            <h2 className="section-title">Serving the Community with <span>No Funds</span></h2>
            <p>RHA Agra chapter works daily to address hunger and education in local communities. Here is what defines us:</p>
          </div>

          <div className="features-grid">
            {features.map((feature, idx) => (
              <div className="feature-card glass" key={idx}>
                <div className="feature-icon-wrapper">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Drives Section */}
      <section className="section" id="drives" style={{ background: 'rgba(var(--primary-rgb), 0.02)' }}>
        <div className="container">
          <div className="section-header">
            <div className="badge"><CalendarIcon /> Impact Drives</div>
            <h2 className="section-title">Active Drives in <span>Agra Chapter</span></h2>
            <p>Our Robins participate in diverse drives to provide nutrition and basic education across slum sectors.</p>
          </div>

          <div className="drives-grid">
            {drives.map((drive, idx) => (
              <div className="drive-card glass" key={idx}>
                <div className="drive-image-placeholder">
                  <span className="drive-tag">{drive.tag}</span>
                  <div style={{ textAlign: 'center', padding: '24px' }}>
                    <h4 style={{ fontSize: '20px', marginBottom: '8px', color: 'var(--text-primary)' }}>{drive.title}</h4>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{drive.location}</p>
                  </div>
                </div>
                <div className="drive-content">
                  <h3>{drive.title}</h3>
                  <p>{drive.desc}</p>
                  <div className="drive-meta">
                    <div className="meta-item">
                      <MapPinIcon /> <span>{drive.location}</span>
                    </div>
                    <div className="meta-item">
                      <CalendarIcon /> <span>{drive.schedule}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer and Donor Registration Tabbed Forms */}
      <section className="section form-section" id="involve">
        <div className="container">
          <div className="section-header">
            <div className="badge"><UsersIcon /> Act Now</div>
            <h2 className="section-title">Make a Difference <span>Today</span></h2>
            <p>Whether you want to join as a volunteer (Robin) or donate surplus food from your cafe, party, or home, get in touch!</p>
          </div>

          <div className="form-layout glass">
            <div className="form-tabs">
              <button 
                className={`form-tab-btn ${activeTab === 'volunteer' ? 'active' : ''}`}
                onClick={() => setActiveTab('volunteer')}
              >
                <UsersIcon /> Become a Volunteer
              </button>
              <button 
                className={`form-tab-btn ${activeTab === 'donor' ? 'active' : ''}`}
                onClick={() => setActiveTab('donor')}
              >
                <GiftIcon /> Donate Surplus Food
              </button>
            </div>

            <div className="form-content">
              {activeTab === 'volunteer' ? (
                <form onSubmit={handleVolunteerSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="vol-name">Full Name *</label>
                    <input 
                      type="text" 
                      id="vol-name" 
                      name="name" 
                      className="form-input" 
                      required 
                      placeholder="Enter your full name"
                      value={volunteerForm.name}
                      onChange={handleVolunteerChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="vol-phone">Contact Number (WhatsApp preferred) *</label>
                    <input 
                      type="tel" 
                      id="vol-phone" 
                      name="phone" 
                      className="form-input" 
                      required 
                      placeholder="e.g. +91 98765 43210"
                      value={volunteerForm.phone}
                      onChange={handleVolunteerChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="vol-email">Email Address</label>
                    <input 
                      type="email" 
                      id="vol-email" 
                      name="email" 
                      className="form-input" 
                      placeholder="e.g. volunteer@example.com"
                      value={volunteerForm.email}
                      onChange={handleVolunteerChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="vol-area">Locality / Area in Agra *</label>
                    <select 
                      id="vol-area" 
                      name="area" 
                      className="form-select" 
                      required
                      value={volunteerForm.area}
                      onChange={handleVolunteerChange}
                    >
                      <option value="">Select your area</option>
                      <option value="Sanjay Place">Sanjay Place</option>
                      <option value="Tajganj">Tajganj</option>
                      <option value="Sikandra">Sikandra</option>
                      <option value="Kamla Nagar">Kamla Nagar</option>
                      <option value="Shastripuram">Shastripuram</option>
                      <option value="Dayalbagh">Dayalbagh</option>
                      <option value="Agra Cantt">Agra Cantt</option>
                      <option value="Other">Other Area</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Availability *</label>
                    <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px' }}>
                        <input 
                          type="radio" 
                          name="availability" 
                          value="weekends" 
                          checked={volunteerForm.availability === 'weekends'}
                          onChange={handleVolunteerChange}
                        /> Weekends
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px' }}>
                        <input 
                          type="radio" 
                          name="availability" 
                          value="weekdays" 
                          checked={volunteerForm.availability === 'weekdays'}
                          onChange={handleVolunteerChange}
                        /> Weekdays
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px' }}>
                        <input 
                          type="radio" 
                          name="availability" 
                          value="both" 
                          checked={volunteerForm.availability === 'both'}
                          onChange={handleVolunteerChange}
                        /> Both
                      </label>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="vol-msg">Why do you want to join the Robins? (Optional)</label>
                    <textarea 
                      id="vol-msg" 
                      name="message" 
                      className="form-textarea" 
                      placeholder="Share a short note about your motivation..."
                      value={volunteerForm.message}
                      onChange={handleVolunteerChange}
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }} disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting Details...' : 'Submit Registration'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleDonorSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="don-name">Donor / Restaurant Name *</label>
                    <input 
                      type="text" 
                      id="don-name" 
                      name="name" 
                      className="form-input" 
                      required 
                      placeholder="Enter restaurant or personal name"
                      value={donorForm.name}
                      onChange={handleDonorChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="don-phone">Contact Number *</label>
                    <input 
                      type="tel" 
                      id="don-phone" 
                      name="phone" 
                      className="form-input" 
                      required 
                      placeholder="Enter contact number"
                      value={donorForm.phone}
                      onChange={handleDonorChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="don-food">Type of Surplus Food (e.g. Rice, Bread, Curry, Dry Snacks) *</label>
                    <input 
                      type="text" 
                      id="don-food" 
                      name="foodType" 
                      className="form-input" 
                      required 
                      placeholder="Describe the items"
                      value={donorForm.foodType}
                      onChange={handleDonorChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="don-qty">Approx. Quantity (Number of servings / plates) *</label>
                    <input 
                      type="number" 
                      id="don-qty" 
                      name="quantity" 
                      className="form-input" 
                      required 
                      placeholder="e.g. 50"
                      min="1"
                      value={donorForm.quantity}
                      onChange={handleDonorChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="don-address">Pickup Address / Landmark in Agra *</label>
                    <textarea 
                      id="don-address" 
                      name="address" 
                      className="form-textarea" 
                      required 
                      placeholder="Enter specific address where Robins can pick up the food"
                      value={donorForm.address}
                      onChange={handleDonorChange}
                    ></textarea>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="don-time">Preferred Pickup Time</label>
                    <input 
                      type="text" 
                      id="don-time" 
                      name="pickupTime" 
                      className="form-input" 
                      placeholder="e.g. Today before 8:00 PM"
                      value={donorForm.pickupTime}
                      onChange={handleDonorChange}
                    />
                  </div>
                  <button type="submit" className="btn btn-accent" style={{ width: '100%', marginTop: '12px' }} disabled={isSubmitting}>
                    {isSubmitting ? 'Requesting Pickup...' : 'Request Food Pickup'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className="section" id="faqs">
        <div className="container">
          <div className="section-header">
            <div className="badge"><InfoIcon /> FAQ</div>
            <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
            <p>Have questions about the Robin Hood Army? We've got you covered.</p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <div 
                className={`faq-item glass ${activeFaq === idx ? 'active' : ''}`} 
                key={idx}
              >
                <button className="faq-question" onClick={() => toggleFaq(idx)}>
                  <span>{faq.q}</span>
                  <span className="faq-icon"><ChevronDownIcon /></span>
                </button>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">
                <span>RHA</span><span className="footer-logo-accent">Agra</span>
              </div>
              <p className="footer-desc">
                Robin Hood Army is a volunteer-led zero-funds organization routing food surplus to the less fortunate. Serving communities since 2014.
              </p>
              <div className="social-links">
                <a href="https://www.instagram.com/mr._atul_raaz_0001/" target='_blank' className="social-icon" aria-label="Instagram"><InstagramIcon /></a>
                <a href="https://www.facebook.com/profile.php?id=100066330632172" target='_blank' className="social-icon" aria-label="Facebook"><FacebookIcon /></a>
                <a href="https://x.com/atulraaz0001" target='_blank' className="social-icon" aria-label="Twitter"><TwitterIcon /></a>
              </div>
            </div>

            <div>
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#" className="footer-link">Home</a></li>
                <li><a href="#mission" className="footer-link">Our Mission</a></li>
                <li><a href="#drives" className="footer-link">Active Drives</a></li>
                <li><a href="#involve" className="footer-link">Become a Robin</a></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-title">Agra Chapter Info</h4>
              <ul className="footer-info">
                <li className="footer-info-item">
                  <MapPinIcon /> <span>Agra, Uttar Pradesh, India</span>
                </li>
                <li className="footer-info-item">
                  <MailIcon /> <span>atulraaz0101@gmail.com</span>
                </li>
                <li className="footer-info-item">
                  <PhoneIcon /> <span>+91 6397935822 (Agra Helpline)</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Robin Hood Army Agra. All rights reserved.</p>
            <p style={{ fontSize: '12px', opacity: 0.8 }}>
              Disclaimer: We do not accept money. RHA is 100% run by volunteers.
            </p>
          </div>
        </div>
      </footer>

      {/* Form Submission Success Toast */}
      {toastMessage && (
        <div className="toast">
          <CheckCircleIcon />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  )
}

export default App
