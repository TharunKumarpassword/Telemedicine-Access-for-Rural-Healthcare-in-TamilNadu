/* ==========================================================================
   Tamil Nadu Telemedicine Access Platform (PRD v1.0)
   Modern Healthcare Design System
   ========================================================================== */

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap');

:root {
  /* Color Palette - Blue & Green Theme */
  --primary-500: #2563EB; /* Primary Blue */
  --primary-600: #1D4ED8;
  --primary-700: #1E40AF;
  --primary-100: #DBEAFE;
  --primary-50:  #EFF6FF;

  --secondary-500: #10B981; /* Health Green */
  --secondary-600: #059669;
  --secondary-100: #D1FAE5;

  --accent-gold: #F59E0B;
  --danger-500: #EF4444;
  --danger-100: #FEE2E2;

  /* Background & Text */
  --bg-app: #F9FAFB;
  --bg-card: #FFFFFF;
  --bg-card-border: rgba(37, 99, 235, 0.12);
  --text-main: #1F2937;
  --text-muted: #6B7280;
  --text-inverse: #FFFFFF;
  --nav-bg: #1E40AF;

  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);
  --shadow-md: 0 4px 20px rgba(37, 99, 235, 0.08);
  --shadow-lg: 0 10px 30px rgba(37, 99, 235, 0.14);

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-full: 9999px;

  --font-main: 'Inter', 'Noto Sans Tamil', -apple-system, BlinkMacSystemFont, sans-serif;
  --transition-fast: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-normal: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Dark Theme Overrides */
[data-theme="dark"] {
  --bg-app: #0F172A;
  --bg-card: #1E293B;
  --bg-card-border: rgba(37, 99, 235, 0.25);
  --text-main: #F9FAFB;
  --text-muted: #9CA3AF;
  --nav-bg: #0F172A;
  --shadow-md: 0 4px 20px rgba(0,0,0,0.4);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-main);
  background-color: var(--bg-app);
  color: var(--text-main);
  line-height: 1.6;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Top Network Bar */
.top-network-bar {
  background: #111827;
  color: #E5E7EB;
  padding: 8px 24px;
  font-size: 0.825rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

.network-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255,255,255,0.12);
  padding: 3px 12px;
  border-radius: var(--radius-full);
  font-weight: 500;
}

.network-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--secondary-500);
}

.network-dot.low {
  background-color: var(--accent-gold);
}

/* Main Navigation Bar */
.main-header {
  background: #FFFFFF;
  padding: 14px 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid #E5E7EB;
}

[data-theme="dark"] .main-header {
  background: #1E293B;
  border-bottom-color: #334155;
}

.brand-section {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  cursor: pointer;
}

.logo-icon {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, var(--primary-500) 0%, var(--secondary-500) 100%);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  font-weight: 800;
  font-size: 1.3rem;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
}

.brand-titles h1 {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--primary-600);
  letter-spacing: -0.01em;
}

.brand-titles p {
  font-size: 0.75rem;
  color: var(--secondary-600);
  font-weight: 600;
}

/* Nav Links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
  list-style: none;
}

.nav-link {
  color: var(--text-main);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  transition: var(--transition-fast);
  cursor: pointer;
}

.nav-link:hover, .nav-link.active {
  color: var(--primary-500);
}

/* Controls & Persona Buttons */
.btn-toggle-switch {
  background: #F3F4F6;
  border: 1px solid #E5E7EB;
  color: var(--text-main);
  padding: 6px 14px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: var(--transition-fast);
}

[data-theme="dark"] .btn-toggle-switch {
  background: #334155;
  border-color: #475569;
  color: #F8FAFC;
}

.btn-toggle-switch:hover {
  background: #E5E7EB;
}

/* Standard Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  min-height: 44px;
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: var(--transition-fast);
  text-decoration: none;
}

.btn-primary {
  background: var(--primary-500);
  color: #FFFFFF;
}

.btn-primary:hover {
  background: var(--primary-600);
  box-shadow: 0 4px 16px rgba(37, 99, 235, 0.3);
  transform: translateY(-1px);
}

.btn-secondary {
  background: var(--secondary-500);
  color: #FFFFFF;
}

.btn-secondary:hover {
  background: var(--secondary-600);
  box-shadow: 0 4px 16px rgba(16, 185, 129, 0.3);
  transform: translateY(-1px);
}

.btn-outline {
  background: transparent;
  border: 2px solid var(--primary-500);
  color: var(--primary-500);
}

.btn-outline:hover {
  background: var(--primary-50);
}

.btn-lg {
  padding: 14px 28px;
  min-height: 52px;
  font-size: 1.05rem;
  font-weight: 700;
  border-radius: var(--radius-md);
}

/* App Main Container */
.app-container {
  flex: 1;
  max-width: 1320px;
  width: 100%;
  margin: 0 auto;
  padding: 24px;
}

/* Hero Section */
.hero-section {
  background: linear-gradient(135deg, #EFF6FF 0%, #E0E7FF 50%, #ECFDF5 100%);
  border-radius: var(--radius-lg);
  padding: 48px 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  margin-bottom: 40px;
  box-shadow: var(--shadow-md);
}

[data-theme="dark"] .hero-section {
  background: linear-gradient(135deg, #1E293B 0%, #0F172A 100%);
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1.2;
  color: #1E293B;
  margin-bottom: 16px;
  letter-spacing: -0.02em;
}

[data-theme="dark"] .hero-title {
  color: #FFFFFF;
}

.hero-subtitle {
  font-size: 1.1rem;
  color: #4B5563;
  margin-bottom: 28px;
}

[data-theme="dark"] .hero-subtitle {
  color: #9CA3AF;
}

.hero-buttons {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.hero-illustration {
  background: #FFFFFF;
  border-radius: var(--radius-lg);
  padding: 24px;
  box-shadow: var(--shadow-lg);
  text-align: center;
  border: 1px solid rgba(37, 99, 235, 0.1);
}

[data-theme="dark"] .hero-illustration {
  background: #1E293B;
  border-color: #334155;
}

/* Service Cards Section */
.section-header {
  text-align: center;
  margin-bottom: 36px;
}

.section-title {
  font-size: 1.85rem;
  font-weight: 800;
  color: var(--text-main);
  margin-bottom: 8px;
}

.section-subtitle {
  font-size: 1rem;
  color: var(--text-muted);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 48px;
}

@media (max-width: 900px) {
  .services-grid { grid-template-columns: repeat(2, 1fr); }
  .hero-section { grid-template-columns: 1fr; }
}

@media (max-width: 600px) {
  .services-grid { grid-template-columns: 1fr; }
}

.service-card {
  background: var(--bg-card);
  border: 1px solid var(--bg-card-border);
  border-radius: var(--radius-md);
  padding: 24px;
  box-shadow: var(--shadow-md);
  transition: var(--transition-normal);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--primary-500);
}

.service-icon {
  width: 52px;
  height: 52px;
  border-radius: var(--radius-md);
  background: var(--primary-50);
  color: var(--primary-500);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
}

.service-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-main);
}

.service-desc {
  font-size: 0.9rem;
  color: var(--text-muted);
}

/* Why Choose Us & Statistics */
.why-us-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 48px;
}

@media (max-width: 900px) {
  .why-us-grid { grid-template-columns: repeat(2, 1fr); }
}

.why-card {
  background: var(--bg-card);
  border-radius: var(--radius-md);
  padding: 20px;
  text-align: center;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--bg-card-border);
}

.stats-banner {
  background: linear-gradient(135deg, var(--primary-600) 0%, var(--primary-700) 100%);
  color: #FFFFFF;
  border-radius: var(--radius-lg);
  padding: 40px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  text-align: center;
  margin-bottom: 48px;
}

.stat-number {
  font-size: 2.2rem;
  font-weight: 800;
  color: #6EE7B7;
}

.stat-label {
  font-size: 0.9rem;
  color: #E0E7FF;
}

/* Testimonials */
.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 48px;
}

@media (max-width: 900px) {
  .testimonials-grid { grid-template-columns: 1fr; }
}

.testimonial-card {
  background: var(--bg-card);
  border-radius: var(--radius-md);
  padding: 24px;
  box-shadow: var(--shadow-md);
  border-left: 4px solid var(--secondary-500);
}

/* Dashboard Card Components */
.card {
  background: var(--bg-card);
  border: 1px solid var(--bg-card-border);
  border-radius: var(--radius-md);
  padding: 24px;
  box-shadow: var(--shadow-md);
  margin-bottom: 24px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(0,0,0,0.06);
}

.card-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--primary-600);
}

[data-theme="dark"] .card-title {
  color: #60A5FA;
}

/* Badges & Metrics */
.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
}

.badge-success { background: var(--secondary-100); color: var(--secondary-600); }
.badge-warning { background: #FEF3C7; color: #D97706; }
.badge-danger { background: var(--danger-100); color: var(--danger-500); }

/* Footer */
.main-footer {
  background: #111827;
  color: #9CA3AF;
  padding: 48px 32px 24px 32px;
  margin-top: 60px;
}

.footer-grid {
  max-width: 1320px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  gap: 40px;
  margin-bottom: 36px;
}

@media (max-width: 900px) {
  .footer-grid { grid-template-columns: 1fr 1fr; }
}

.footer-col h4 {
  color: #FFFFFF;
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.footer-col ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-col a {
  color: #9CA3AF;
  text-decoration: none;
  font-size: 0.9rem;
  transition: var(--transition-fast);
}

.footer-col a:hover {
  color: #FFFFFF;
}

/* View Section Displays */
.portal-view {
  display: none;
  animation: fadeIn 0.3s ease-in-out;
}

.portal-view.active {
  display: block;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Modals */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(15, 23, 42, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
}

.modal-overlay.active {
  opacity: 1;
  pointer-events: auto;
}

.modal-box {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  max-width: 680px;
  width: 92%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 28px;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--bg-card-border);
}

/* Form inputs */
.form-group {
  margin-bottom: 16px;
}
.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 6px;
  color: var(--text-main);
}
.form-control {
  width: 100%;
  padding: 10px 14px;
  min-height: 44px;
  border: 1px solid #D1D5DB;
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  font-family: inherit;
  background: #FFFFFF;
  color: #1F2937;
}
[data-theme="dark"] .form-control {
  background: #1E293B;
  border-color: #475569;
  color: #F9FAFB;
}
