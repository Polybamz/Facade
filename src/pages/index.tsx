import { useState, useEffect } from 'react';

export default function Facade() {
  const BASE_COUNT = 47;
  const [signups, setSignups] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [position, setPosition] = useState(BASE_COUNT + 1);
  const [scrollY, setScrollY] = useState(0);
  const [activeWork, setActiveWork] = useState(0);
  const [formData, setFormData] = useState({
    name: '', email: '', business: '', type: '', location: ''
  });

  const displayCount = BASE_COUNT + signups.length;
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    const entry = { ...formData, timestamp: new Date().toISOString() };
    const newSignups = [...signups, entry];
    setSignups(newSignups);
    setPosition(BASE_COUNT + newSignups.length);
    setSubmitted(true);
  };

  // Track scroll for hero parallax + nav blur
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Intersection Observer for reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fc-visible');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.fc-reveal, .fc-reveal-scale').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [submitted]);

  // Auto-rotate work showcase
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWork((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Inject fonts and styles
  useEffect(() => {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Instrument+Serif:ital@0;1&display=swap';
    document.head.appendChild(fontLink);

    const style = document.createElement('style');
    style.textContent = `
      :root {
        --bg: #fbfbfd;
        --bg-dark: #000000;
        --bg-section: #f5f5f7;
        --ink: #1d1d1f;
        --ink-soft: #6e6e73;
        --ink-faint: #86868b;
        --accent: #0071e3;
        --accent-warm: #ff6b35;
        --gradient-1: linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ffd23f 100%);
        --gradient-2: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        --gradient-3: linear-gradient(135deg, #0071e3 0%, #00c6ff 100%);
        --ease-apple: cubic-bezier(0.4, 0.0, 0.2, 1);
        --ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);
      }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        background: var(--bg);
        color: var(--ink);
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif;
        font-weight: 400;
        line-height: 1.5;
        -webkit-font-smoothing: antialiased;
        overflow-x: hidden;
      }

      .fc-reveal {
        opacity: 0;
        transform: translateY(40px);
        transition: opacity 1.2s var(--ease-apple), transform 1.2s var(--ease-apple);
      }
      .fc-reveal.fc-visible { opacity: 1; transform: translateY(0); }
      .fc-reveal.fc-delay-1 { transition-delay: 0.1s; }
      .fc-reveal.fc-delay-2 { transition-delay: 0.2s; }
      .fc-reveal.fc-delay-3 { transition-delay: 0.3s; }

      .fc-reveal-scale {
        opacity: 0;
        transform: scale(0.92);
        transition: opacity 1s var(--ease-apple), transform 1s var(--ease-apple);
      }
      .fc-reveal-scale.fc-visible { opacity: 1; transform: scale(1); }

      .fc-nav {
        position: fixed;
        top: 0; left: 0; right: 0;
        height: 48px;
        z-index: 1000;
        backdrop-filter: saturate(180%) blur(20px);
        -webkit-backdrop-filter: saturate(180%) blur(20px);
        border-bottom: 1px solid rgba(0, 0, 0, 0.04);
        transition: background 0.3s var(--ease-apple);
      }
      .fc-nav-inner {
        max-width: 1200px;
        margin: 0 auto;
        height: 100%;
        padding: 0 22px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .fc-logo {
        font-size: 19px;
        font-weight: 600;
        letter-spacing: -0.022em;
      }
      .fc-logo .dot { color: var(--accent-warm); }
      .fc-nav-links {
        display: flex;
        gap: 32px;
        font-size: 12px;
        color: var(--ink);
      }
      .fc-nav-links a {
        cursor: pointer;
        opacity: 0.88;
        transition: opacity 0.2s;
      }
      .fc-nav-links a:hover { opacity: 1; }
      .fc-nav-cta {
        background: var(--ink);
        color: white;
        padding: 7px 14px;
        border-radius: 980px;
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        border: none;
        transition: background 0.2s;
        font-family: inherit;
      }
      .fc-nav-cta:hover { background: #2c2c2e; }

      .fc-hero {
        min-height: 100vh;
        padding: 100px 22px 60px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        position: relative;
        overflow: hidden;
      }
      .fc-hero-bg {
        position: absolute;
        inset: 0;
        z-index: 0;
        overflow: hidden;
      }
      .fc-blob {
        position: absolute;
        border-radius: 50%;
        filter: blur(80px);
        opacity: 0.55;
        animation: blobFloat 18s ease-in-out infinite;
      }
      .fc-blob-1 {
        width: 600px; height: 600px;
        background: radial-gradient(circle, #ff6b35, transparent 70%);
        top: -200px; left: -200px;
      }
      .fc-blob-2 {
        width: 500px; height: 500px;
        background: radial-gradient(circle, #ffd23f, transparent 70%);
        top: 30%; right: -150px;
        animation-delay: -6s;
      }
      .fc-blob-3 {
        width: 450px; height: 450px;
        background: radial-gradient(circle, #ff8c69, transparent 70%);
        bottom: -100px; left: 30%;
        animation-delay: -12s;
      }
      @keyframes blobFloat {
        0%, 100% { transform: translate(0, 0) scale(1); }
        33% { transform: translate(60px, -40px) scale(1.08); }
        66% { transform: translate(-40px, 60px) scale(0.95); }
      }

      .fc-hero-content {
        position: relative;
        z-index: 2;
        max-width: 900px;
      }
      .fc-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 14px;
        background: rgba(255, 255, 255, 0.7);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(0, 0, 0, 0.08);
        border-radius: 980px;
        font-size: 12px;
        font-weight: 500;
        color: var(--ink-soft);
        margin-bottom: 28px;
        animation: slideDown 1s var(--ease-apple) both;
      }
      .fc-pill-dot {
        width: 6px; height: 6px;
        background: #34c759;
        border-radius: 50%;
        animation: pulse 2s infinite;
      }
      @keyframes pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.6; transform: scale(1.3); }
      }
      @keyframes slideDown {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .fc-headline {
        font-size: clamp(48px, 8vw, 96px);
        font-weight: 700;
        letter-spacing: -0.025em;
        line-height: 1.05;
        margin-bottom: 24px;
        animation: heroIn 1.2s var(--ease-apple) 0.1s both;
      }
      .fc-headline .gradient {
        background: var(--gradient-1);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        font-family: 'Instrument Serif', serif;
        font-style: italic;
        font-weight: 400;
      }
      @keyframes heroIn {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .fc-sub {
        font-size: clamp(19px, 2.2vw, 24px);
        color: var(--ink-soft);
        max-width: 640px;
        margin: 0 auto 40px;
        line-height: 1.4;
        animation: heroIn 1.2s var(--ease-apple) 0.3s both;
      }

      .fc-cta-row {
        display: flex;
        gap: 16px;
        justify-content: center;
        flex-wrap: wrap;
        animation: heroIn 1.2s var(--ease-apple) 0.5s both;
      }
      .fc-btn {
        padding: 13px 24px;
        border-radius: 980px;
        font-size: 15px;
        font-weight: 500;
        cursor: pointer;
        border: none;
        transition: all 0.3s var(--ease-apple);
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-family: inherit;
      }
      .fc-btn-primary {
        background: var(--ink);
        color: white;
      }
      .fc-btn-primary:hover {
        background: #2c2c2e;
        transform: translateY(-1px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
      }
      .fc-btn-ghost {
        background: rgba(255, 255, 255, 0.6);
        color: var(--ink);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(0, 0, 0, 0.08);
      }
      .fc-btn-ghost:hover {
        background: white;
        transform: translateY(-1px);
      }
      .fc-btn .arrow { transition: transform 0.3s var(--ease-spring); }
      .fc-btn:hover .arrow { transform: translateX(4px); }

      .fc-hero-stats {
        display: flex;
        gap: 48px;
        margin-top: 80px;
        flex-wrap: wrap;
        justify-content: center;
        animation: heroIn 1.2s var(--ease-apple) 0.7s both;
      }
      .fc-stat-num {
        font-size: 36px;
        font-weight: 600;
        letter-spacing: -0.02em;
        background: var(--gradient-1);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .fc-stat-label {
        font-size: 13px;
        color: var(--ink-soft);
        margin-top: 4px;
      }

      .fc-section {
        padding: 120px 22px;
        max-width: 1200px;
        margin: 0 auto;
      }
      .fc-section-gray {
        background: var(--bg-section);
        padding: 120px 22px;
      }
      .fc-section-inner {
        max-width: 1200px;
        margin: 0 auto;
      }
      .fc-eyebrow {
        font-size: 13px;
        font-weight: 600;
        color: var(--accent-warm);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        margin-bottom: 16px;
      }
      .fc-section-h2 {
        font-size: clamp(36px, 5vw, 64px);
        font-weight: 700;
        letter-spacing: -0.022em;
        line-height: 1.08;
        margin-bottom: 24px;
        max-width: 800px;
      }
      .fc-section-h2 .italic {
        font-family: 'Instrument Serif', serif;
        font-style: italic;
        font-weight: 400;
        background: var(--gradient-1);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .fc-section-sub {
        font-size: 19px;
        color: var(--ink-soft);
        max-width: 600px;
        line-height: 1.45;
        margin-bottom: 64px;
      }

      .fc-feature-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 24px;
      }
      .fc-feature {
        background: white;
        border-radius: 28px;
        padding: 48px;
        position: relative;
        overflow: hidden;
        transition: transform 0.5s var(--ease-apple), box-shadow 0.5s var(--ease-apple);
        border: 1px solid rgba(0,0,0,0.04);
      }
      .fc-feature:hover {
        transform: translateY(-4px);
        box-shadow: 0 24px 48px rgba(0, 0, 0, 0.08);
      }
      .fc-feature-tall { grid-row: span 2; }
      .fc-feature-icon {
        width: 56px;
        height: 56px;
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 24px;
        font-size: 28px;
        color: white;
      }
      .fc-feature-icon-1 { background: var(--gradient-1); }
      .fc-feature-icon-2 { background: var(--gradient-2); }
      .fc-feature-icon-3 { background: var(--gradient-3); }
      .fc-feature h3 {
        font-size: 28px;
        font-weight: 600;
        letter-spacing: -0.018em;
        margin-bottom: 12px;
      }
      .fc-feature p {
        font-size: 16px;
        color: var(--ink-soft);
        line-height: 1.55;
      }
      .fc-feature-visual {
        margin-top: 32px;
        height: 200px;
        border-radius: 16px;
        position: relative;
        overflow: hidden;
      }
      .fc-browser {
        background: #1d1d1f;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      }
      .fc-browser-bar {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 10px 14px;
        background: #2c2c2e;
      }
      .fc-browser-dot {
        width: 11px; height: 11px; border-radius: 50%;
      }
      .fc-browser-dot:nth-child(1) { background: #ff5f57; }
      .fc-browser-dot:nth-child(2) { background: #ffbd2e; }
      .fc-browser-dot:nth-child(3) { background: #28c941; }
      .fc-browser-url {
        margin-left: 12px;
        font-size: 11px;
        color: #86868b;
      }
      .fc-browser-content {
        height: 140px;
        background: linear-gradient(135deg, #fef3e2 0%, #ffd6a5 100%);
        position: relative;
      }
      .fc-browser-content::after {
        content: '';
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 20% 30%, rgba(255, 107, 53, 0.4), transparent 40%),
          radial-gradient(circle at 80% 70%, rgba(247, 147, 30, 0.3), transparent 40%);
      }

      .fc-showcase {
        background: var(--bg-dark);
        color: white;
        padding: 120px 22px;
        text-align: center;
      }
      .fc-showcase h2 {
        font-size: clamp(40px, 6vw, 80px);
        font-weight: 700;
        letter-spacing: -0.022em;
        line-height: 1.05;
        margin-bottom: 24px;
        max-width: 900px;
        margin-left: auto;
        margin-right: auto;
      }
      .fc-showcase h2 .gradient {
        font-family: 'Instrument Serif', serif;
        font-style: italic;
        font-weight: 400;
        background: var(--gradient-1);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .fc-showcase p {
        font-size: 19px;
        color: rgba(255, 255, 255, 0.7);
        max-width: 600px;
        margin: 0 auto 64px;
      }

      .fc-work-stage {
        position: relative;
        max-width: 1100px;
        margin: 0 auto;
        height: 560px;
      }
      .fc-work-card {
        position: absolute;
        inset: 0;
        opacity: 0;
        transform: scale(0.96);
        transition: opacity 1s var(--ease-apple), transform 1s var(--ease-apple);
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        align-items: center;
        text-align: left;
        pointer-events: none;
      }
      .fc-work-card.active {
        opacity: 1;
        transform: scale(1);
        pointer-events: all;
      }
      .fc-work-info { padding: 0 20px; }
      .fc-work-tag {
        display: inline-block;
        padding: 6px 14px;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 980px;
        font-size: 12px;
        font-weight: 500;
        color: rgba(255, 255, 255, 0.85);
        margin-bottom: 24px;
      }
      .fc-work-title {
        font-size: clamp(32px, 4vw, 48px);
        font-weight: 600;
        letter-spacing: -0.02em;
        line-height: 1.1;
        margin-bottom: 16px;
      }
      .fc-work-desc {
        font-size: 17px;
        color: rgba(255, 255, 255, 0.65);
        line-height: 1.5;
        margin-bottom: 32px;
      }
      .fc-work-metrics {
        display: flex;
        gap: 32px;
      }
      .fc-work-metric .num {
        font-size: 32px;
        font-weight: 600;
        letter-spacing: -0.02em;
      }
      .fc-work-metric .lbl {
        font-size: 12px;
        color: rgba(255, 255, 255, 0.5);
        margin-top: 4px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .fc-work-visual {
        height: 460px;
        border-radius: 24px;
        overflow: hidden;
        position: relative;
        box-shadow: 0 40px 80px rgba(0, 0, 0, 0.5);
      }
      .fc-work-visual-1 { background: linear-gradient(135deg, #2d3748 0%, #1a202c 100%); }
      .fc-work-visual-2 { background: linear-gradient(135deg, #ff6b35 0%, #d4451f 100%); }
      .fc-work-visual-3 { background: linear-gradient(135deg, #2c5e3f 0%, #1a3a26 100%); }
      .fc-work-mock {
        position: absolute;
        inset: 40px;
        background: white;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      }
      .fc-mock-header {
        height: 60px;
        background: white;
        border-bottom: 1px solid #f0f0f0;
        display: flex;
        align-items: center;
        padding: 0 20px;
        gap: 24px;
      }
      .fc-mock-logo {
        font-family: 'Instrument Serif', serif;
        font-style: italic;
        font-size: 20px;
        color: #1d1d1f;
      }
      .fc-mock-nav {
        display: flex;
        gap: 18px;
        font-size: 11px;
        color: #6e6e73;
        margin-left: auto;
      }
      .fc-mock-hero {
        padding: 40px 30px;
        height: calc(100% - 60px);
        position: relative;
      }
      .fc-mock-hero h4 {
        font-size: 28px;
        font-weight: 700;
        line-height: 1.05;
        letter-spacing: -0.02em;
        color: #1d1d1f;
        margin-bottom: 12px;
        max-width: 50%;
      }
      .fc-mock-hero p {
        font-size: 12px;
        color: #6e6e73;
        margin-bottom: 20px;
        line-height: 1.5;
        max-width: 50%;
      }
      .fc-mock-btn {
        display: inline-block;
        padding: 8px 16px;
        background: #1d1d1f;
        color: white;
        border-radius: 980px;
        font-size: 11px;
        font-weight: 500;
      }
      .fc-mock-img {
        position: absolute;
        right: 30px;
        top: 30px;
        bottom: 30px;
        width: 42%;
        border-radius: 12px;
      }
      .fc-mock-img-1 { background: linear-gradient(135deg, #f5f5f7 0%, #d2d2d7 100%); }
      .fc-mock-img-2 { background: linear-gradient(135deg, #fef3e2 0%, #ff8c42 100%); }
      .fc-mock-img-3 { background: linear-gradient(135deg, #e8f5e9 0%, #66bb6a 100%); }

      .fc-work-dots {
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-top: 48px;
      }
      .fc-work-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.25);
        cursor: pointer;
        transition: all 0.3s var(--ease-apple);
        border: none;
        padding: 0;
      }
      .fc-work-dot.active {
        background: var(--accent-warm);
        width: 28px;
        border-radius: 8px;
      }

      .fc-steps-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 0;
      }
      .fc-step {
        padding: 0 32px;
        position: relative;
      }
      .fc-step:not(:last-child)::after {
        content: '';
        position: absolute;
        right: 0;
        top: 60px;
        width: 1px;
        height: calc(100% - 60px);
        background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.1), transparent);
      }
      .fc-step-num {
        font-size: 14px;
        font-weight: 600;
        color: var(--accent-warm);
        margin-bottom: 24px;
        font-variant-numeric: tabular-nums;
      }
      .fc-step-glyph {
        width: 64px;
        height: 64px;
        border-radius: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 28px;
        font-size: 28px;
      }
      .fc-step-glyph-1 { background: linear-gradient(135deg, #fef3e2, #ffd6a5); }
      .fc-step-glyph-2 { background: linear-gradient(135deg, #e0e7ff, #c7d2fe); }
      .fc-step-glyph-3 { background: linear-gradient(135deg, #d1fae5, #a7f3d0); }
      .fc-step h3 {
        font-size: 24px;
        font-weight: 600;
        letter-spacing: -0.018em;
        margin-bottom: 12px;
      }
      .fc-step p {
        color: var(--ink-soft);
        font-size: 16px;
        line-height: 1.55;
        margin-bottom: 16px;
      }
      .fc-step-time {
        font-size: 12px;
        font-weight: 500;
        color: var(--ink-faint);
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }

      .fc-waitlist-section {
        background: var(--bg-dark);
        color: white;
        padding: 140px 22px;
        position: relative;
        overflow: hidden;
      }
      .fc-waitlist-bg {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 20% 50%, rgba(255, 107, 53, 0.18), transparent 50%),
          radial-gradient(circle at 80% 30%, rgba(255, 210, 63, 0.1), transparent 50%);
        pointer-events: none;
      }
      .fc-waitlist-inner {
        max-width: 720px;
        margin: 0 auto;
        position: relative;
        z-index: 2;
        text-align: center;
      }
      .fc-waitlist-title {
        font-size: clamp(40px, 6vw, 72px);
        font-weight: 700;
        letter-spacing: -0.022em;
        line-height: 1.05;
        margin-bottom: 24px;
      }
      .fc-waitlist-title .gradient {
        font-family: 'Instrument Serif', serif;
        font-style: italic;
        font-weight: 400;
        background: var(--gradient-1);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .fc-waitlist-sub {
        font-size: 19px;
        color: rgba(255, 255, 255, 0.7);
        margin-bottom: 56px;
        max-width: 540px;
        margin-left: auto;
        margin-right: auto;
        line-height: 1.45;
      }

      .fc-form {
        background: rgba(255, 255, 255, 0.04);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 28px;
        padding: 40px;
        text-align: left;
      }
      .fc-form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin-bottom: 24px;
      }
      .fc-field { display: flex; flex-direction: column; }
      .fc-field.full { grid-column: 1 / -1; }
      .fc-field label {
        font-size: 12px;
        font-weight: 500;
        color: rgba(255, 255, 255, 0.55);
        margin-bottom: 8px;
      }
      .fc-field input,
      .fc-field select {
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        padding: 14px 16px;
        color: white;
        font-family: inherit;
        font-size: 15px;
        outline: none;
        transition: all 0.25s var(--ease-apple);
      }
      .fc-field input::placeholder { color: rgba(255, 255, 255, 0.3); }
      .fc-field input:focus,
      .fc-field select:focus {
        background: rgba(255, 255, 255, 0.1);
        border-color: var(--accent-warm);
        box-shadow: 0 0 0 4px rgba(255, 107, 53, 0.15);
      }
      .fc-field select option {
        background: #1d1d1f;
        color: white;
      }

      .fc-form-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 32px;
        padding-top: 24px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        flex-wrap: wrap;
        gap: 16px;
      }
      .fc-submit {
        background: var(--gradient-1);
        color: white;
        border: none;
        padding: 14px 28px;
        border-radius: 980px;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s var(--ease-apple);
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-family: inherit;
      }
      .fc-submit:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 30px rgba(255, 107, 53, 0.4);
      }
      .fc-submit .arrow { transition: transform 0.3s var(--ease-spring); }
      .fc-submit:hover .arrow { transform: translateX(4px); }
      .fc-counter {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 13px;
        color: rgba(255, 255, 255, 0.55);
      }
      .fc-counter-bar {
        width: 100px;
        height: 4px;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 4px;
        overflow: hidden;
      }
      .fc-counter-fill {
        height: 100%;
        background: var(--gradient-1);
        border-radius: 4px;
        transition: width 0.6s var(--ease-apple);
      }
      .fc-counter-num {
        font-weight: 600;
        color: white;
        font-variant-numeric: tabular-nums;
      }

      .fc-success {
        text-align: center;
        padding: 40px 0;
        animation: successIn 0.6s var(--ease-spring);
      }
      @keyframes successIn {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
      }
      .fc-success-icon {
        width: 80px;
        height: 80px;
        margin: 0 auto 28px;
        border-radius: 50%;
        background: var(--gradient-1);
        display: flex;
        align-items: center;
        justify-content: center;
        animation: successPop 0.6s var(--ease-spring) 0.2s both;
      }
      @keyframes successPop {
        from { transform: scale(0); }
        50% { transform: scale(1.15); }
        to { transform: scale(1); }
      }
      .fc-success h3 {
        font-size: 36px;
        font-weight: 700;
        letter-spacing: -0.02em;
        margin-bottom: 12px;
      }
      .fc-success p {
        font-size: 17px;
        color: rgba(255, 255, 255, 0.65);
        max-width: 440px;
        margin: 0 auto 24px;
      }
      .fc-success-pos {
        display: inline-block;
        padding: 8px 20px;
        background: rgba(255, 107, 53, 0.15);
        border: 1px solid rgba(255, 107, 53, 0.3);
        color: var(--accent-warm);
        border-radius: 980px;
        font-size: 13px;
        font-weight: 600;
      }

      .fc-footer {
        background: var(--bg-section);
        padding: 60px 22px 40px;
        font-size: 12px;
        color: var(--ink-soft);
      }
      .fc-footer-inner {
        max-width: 1200px;
        margin: 0 auto;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 16px;
        padding-top: 24px;
        border-top: 1px solid rgba(0, 0, 0, 0.08);
      }
      .fc-footer-meta {
        display: flex;
        gap: 24px;
      }

      @media (max-width: 900px) {
        .fc-nav-links { display: none; }
        .fc-hero { padding-top: 80px; }
        .fc-hero-stats { gap: 32px; margin-top: 56px; }
        .fc-section, .fc-section-gray { padding: 80px 22px; }
        .fc-feature-grid { grid-template-columns: 1fr; }
        .fc-feature { padding: 32px; }
        .fc-feature-tall { grid-row: auto; }
        .fc-work-stage { height: auto; min-height: 700px; }
        .fc-work-card { position: relative; grid-template-columns: 1fr; gap: 32px; inset: auto; }
        .fc-work-card:not(.active) { display: none; }
        .fc-work-visual { height: 320px; }
        .fc-work-info { padding: 0; }
        .fc-steps-grid { grid-template-columns: 1fr; gap: 48px; }
        .fc-step { padding: 0; }
        .fc-step:not(:last-child)::after { display: none; }
        .fc-form { padding: 24px; }
        .fc-form-grid { grid-template-columns: 1fr; }
        .fc-form-footer { flex-direction: column; align-items: stretch; }
        .fc-submit { width: 100%; justify-content: center; }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(fontLink);
      document.head.removeChild(style);
    };
  }, []);

  const works = [
    {
      tag: 'Boutique hotel',
      title: 'Maison Ébène',
      desc: 'A heritage hotel in Yaoundé reimagined for the digital traveler. Doubled direct bookings within 60 days of launch.',
      metrics: [{ n: '+218%', l: 'Direct bookings' }, { n: '0.8s', l: 'Load time' }],
      visual: 'fc-work-visual-1',
      mock: 'fc-mock-img-1',
      hero: 'A stay, made in stone.',
      sub: 'Twelve rooms. One unforgettable address.',
    },
    {
      tag: 'Restaurant',
      title: 'Brasserie Centrale',
      desc: 'Brought a 30-year-old establishment online with reservations, menu, and atmosphere intact.',
      metrics: [{ n: '+340%', l: 'Reservations' }, { n: '14 days', l: 'To launch' }],
      visual: 'fc-work-visual-2',
      mock: 'fc-mock-img-2',
      hero: 'Where the city eats.',
      sub: 'Open every evening since 1994.',
    },
    {
      tag: 'Eco lodge',
      title: 'Forêt & Co.',
      desc: 'A safari lodge website that loads in under a second on village 3G. Built for travelers, optimized for reality.',
      metrics: [{ n: '0.6s', l: 'Mobile load' }, { n: '92', l: 'Lighthouse' }],
      visual: 'fc-work-visual-3',
      mock: 'fc-mock-img-3',
      hero: 'Closer to wild.',
      sub: 'A lodge in the heart of the rainforest.',
    },
  ];

  const navBg = scrollY > 20 ? 'rgba(251, 251, 253, 0.88)' : 'rgba(251, 251, 253, 0.72)';

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <nav className="fc-nav" style={{ background: navBg }}>
        <div className="fc-nav-inner">
          <div className="fc-logo">Façade<span className="dot">.</span></div>
          <div className="fc-nav-links">
            <a onClick={() => scrollTo('work')}>Work</a>
            <a onClick={() => scrollTo('process')}>Process</a>
            <a onClick={() => scrollTo('waitlist')}>Pricing</a>
          </div>
          <button className="fc-nav-cta" onClick={() => scrollTo('waitlist')}>
            Join waitlist
          </button>
        </div>
      </nav>

      <section className="fc-hero">
        <div className="fc-hero-bg">
          <div className="fc-blob fc-blob-1"></div>
          <div className="fc-blob fc-blob-2"></div>
          <div className="fc-blob fc-blob-3"></div>
        </div>
        <div className="fc-hero-content" style={{ transform: `translateY(${scrollY * 0.15}px)`, opacity: Math.max(0, 1 - scrollY / 600) }}>
          <div className="fc-pill">
            <span className="fc-pill-dot"></span>
            Now accepting first 50 clients · Cohort 2026
          </div>
          <h1 className="fc-headline">
            Websites for places<br />
            <span className="gradient">worth visiting.</span>
          </h1>
          <p className="fc-sub">
            Distinctive websites for hotels, restaurants, and small businesses — engineered to convert browsers into bookings.
          </p>
          <div className="fc-cta-row">
            <button className="fc-btn fc-btn-primary" onClick={() => scrollTo('waitlist')}>
              Reserve your slot <span className="arrow">→</span>
            </button>
            <button className="fc-btn fc-btn-ghost" onClick={() => scrollTo('work')}>
              See the work
            </button>
          </div>
          <div className="fc-hero-stats">
            <div>
              <div className="fc-stat-num">14 days</div>
              <div className="fc-stat-label">Brief to launch</div>
            </div>
            <div>
              <div className="fc-stat-num">$890</div>
              <div className="fc-stat-label">Starting investment</div>
            </div>
            <div>
              <div className="fc-stat-num">+218%</div>
              <div className="fc-stat-label">Avg. booking lift</div>
            </div>
          </div>
        </div>
      </section>

      <section className="fc-section">
        <div className="fc-reveal">
          <div className="fc-eyebrow">What you get</div>
          <h2 className="fc-section-h2">
            Designed to be <span className="italic">remembered.</span><br />
            Engineered to convert.
          </h2>
          <p className="fc-section-sub">
            Every site we ship is custom-designed, blazingly fast, and built to make your guests do one thing: book.
          </p>
        </div>

        <div className="fc-feature-grid">
          <div className="fc-feature fc-feature-tall fc-reveal fc-delay-1">
            <div className="fc-feature-icon fc-feature-icon-1">✦</div>
            <h3>Custom design, not a template.</h3>
            <p>Every business is different. Your website should be too. Hand-crafted layouts, original typography, and photography that tells your story.</p>
            <div className="fc-feature-visual">
              <div className="fc-browser">
                <div className="fc-browser-bar">
                  <div className="fc-browser-dot"></div>
                  <div className="fc-browser-dot"></div>
                  <div className="fc-browser-dot"></div>
                  <div className="fc-browser-url">maisonebene.cm</div>
                </div>
                <div className="fc-browser-content"></div>
              </div>
            </div>
          </div>

          <div className="fc-feature fc-reveal fc-delay-2">
            <div className="fc-feature-icon fc-feature-icon-2">⚡</div>
            <h3>Sub-second load times.</h3>
            <p>Built mobile-first with edge hosting. Loads instantly on village 3G or city fiber alike.</p>
          </div>

          <div className="fc-feature fc-reveal fc-delay-3">
            <div className="fc-feature-icon fc-feature-icon-3">⌘</div>
            <h3>Bookings, built in.</h3>
            <p>Direct reservations, payments, and multi-language support. No third-party fees eating your margin.</p>
          </div>
        </div>
      </section>

      <section className="fc-showcase" id="work">
        <div className="fc-reveal">
          <div className="fc-eyebrow" style={{ color: 'var(--accent-warm)' }}>Recent work</div>
          <h2>Don't take our word.<br /><span className="gradient">See the results.</span></h2>
          <p>A few of the businesses we've recently launched.</p>
        </div>

        <div className="fc-work-stage fc-reveal-scale">
          {works.map((w, i) => (
            <div key={i} className={`fc-work-card ${activeWork === i ? 'active' : ''}`}>
              <div className="fc-work-info">
                <div className="fc-work-tag">{w.tag}</div>
                <h3 className="fc-work-title">{w.title}</h3>
                <p className="fc-work-desc">{w.desc}</p>
                <div className="fc-work-metrics">
                  {w.metrics.map((m, mi) => (
                    <div key={mi} className="fc-work-metric">
                      <div className="num">{m.n}</div>
                      <div className="lbl">{m.l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className={`fc-work-visual ${w.visual}`}>
                <div className="fc-work-mock">
                  <div className="fc-mock-header">
                    <div className="fc-mock-logo">{w.title}</div>
                    <div className="fc-mock-nav">
                      <span>Stay</span>
                      <span>Dine</span>
                      <span>Visit</span>
                    </div>
                  </div>
                  <div className="fc-mock-hero">
                    <h4>{w.hero}</h4>
                    <p>{w.sub}</p>
                    <div className="fc-mock-btn">Book now →</div>
                    <div className={`fc-mock-img ${w.mock}`}></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="fc-work-dots">
          {works.map((_, i) => (
            <button
              key={i}
              className={`fc-work-dot ${activeWork === i ? 'active' : ''}`}
              onClick={() => setActiveWork(i)}
              aria-label={`Show project ${i + 1}`}
            ></button>
          ))}
        </div>
      </section>

      <section className="fc-section-gray" id="process">
        <div className="fc-section-inner">
          <div className="fc-reveal">
            <div className="fc-eyebrow">Process</div>
            <h2 className="fc-section-h2">From brief to live<br />in <span className="italic">two weeks.</span></h2>
            <p className="fc-section-sub">A simple, transparent process designed to respect your time.</p>
          </div>

          <div className="fc-steps-grid">
            <div className="fc-step fc-reveal fc-delay-1">
              <div className="fc-step-num">01</div>
              <div className="fc-step-glyph fc-step-glyph-1">✎</div>
              <h3>Conversation</h3>
              <p>A 30-minute call. We learn your business, your guests, and what you want them to do on the page.</p>
              <div className="fc-step-time">Day 01</div>
            </div>
            <div className="fc-step fc-reveal fc-delay-2">
              <div className="fc-step-num">02</div>
              <div className="fc-step-glyph fc-step-glyph-2">◆</div>
              <h3>Design & build</h3>
              <p>Custom design within a week. We build, you review, we refine — until every detail feels right.</p>
              <div className="fc-step-time">Day 02 — 10</div>
            </div>
            <div className="fc-step fc-reveal fc-delay-3">
              <div className="fc-step-num">03</div>
              <div className="fc-step-glyph fc-step-glyph-3">⚡</div>
              <h3>Launch & care</h3>
              <p>We ship, train your team, and stay on call. Hosting, security, and updates included.</p>
              <div className="fc-step-time">Day 14 — onward</div>
            </div>
          </div>
        </div>
      </section>

      <section className="fc-waitlist-section" id="waitlist">
        <div className="fc-waitlist-bg"></div>
        <div className="fc-waitlist-inner fc-reveal">
          {!submitted ? (
            <>
              <h2 className="fc-waitlist-title">
                Join the <span className="gradient">founding</span><br />cohort.
              </h2>
              <p className="fc-waitlist-sub">
                We're taking on 50 businesses for our pilot. Founding clients get a permanent 30% discount, priority slots, and a hand in shaping how we work.
              </p>

              <form className="fc-form" onSubmit={handleSubmit}>
                <div className="fc-form-grid">
                  <div className="fc-field">
                    <label htmlFor="name">Your name</label>
                    <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="Jane Mbeki" />
                  </div>
                  <div className="fc-field">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} placeholder="jane@hotel.com" />
                  </div>
                  <div className="fc-field">
                    <label htmlFor="business">Business name</label>
                    <input type="text" id="business" name="business" required value={formData.business} onChange={handleChange} placeholder="Hotel Akwa Palace" />
                  </div>
                  <div className="fc-field">
                    <label htmlFor="type">Business type</label>
                    <select id="type" name="type" required value={formData.type} onChange={handleChange}>
                      <option value="" disabled>Select one</option>
                      <option value="hotel">Hotel / Lodge</option>
                      <option value="restaurant">Restaurant / Café</option>
                      <option value="company">Small business</option>
                      <option value="tours">Tours / Experiences</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="fc-field full">
                    <label htmlFor="location">Location</label>
                    <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} placeholder="Douala, Cameroon" />
                  </div>
                </div>
                <div className="fc-form-footer">
                  <button type="submit" className="fc-submit">
                    Reserve my slot <span className="arrow">→</span>
                  </button>
                  <div className="fc-counter">
                    <div className="fc-counter-bar">
                      <div className="fc-counter-fill" style={{ width: `${(displayCount / 50) * 100}%` }}></div>
                    </div>
                    <span><span className="fc-counter-num">{displayCount}</span> / 50 taken</span>
                  </div>
                </div>
              </form>
            </>
          ) : (
            <div className="fc-success">
              <div className="fc-success-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="36" height="36">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <h3>You're on the list.</h3>
              <p>We'll be in touch within 48 hours to schedule your conversation. Welcome to the founding cohort.</p>
              <div className="fc-success-pos">Position №{position} of 50</div>
            </div>
          )}
        </div>
      </section>

      <footer className="fc-footer">
        <div className="fc-footer-inner">
          <div>© 2026 Façade Studio. Made in Yaoundé.</div>
          <div className="fc-footer-meta">
            <span>hello@facade.studio</span>
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}