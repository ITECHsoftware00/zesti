'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './page.module.css';

// ─── Types ────────────────────────────────────────────────────────────────────
interface Product {
  id: number;
  name: string;
  tagline: string;
  description: string;
  price: number;
  image: string;
  accent: string;
  tag: string;
  ingredients: string[];
  emoji: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Zesti Original',
    tagline: 'The Classic Bold',
    description: 'A bold fusion of hibiscus, warming ginger and deep cocoa. The drink that started it all.',
    price: 3.99,
    image: '/images/change_the_fola_to_zesti_202605252237.jpeg',
    accent: '#ff0001',
    tag: 'Bestseller',
    ingredients: ['Hibiscus', 'Ginger', 'Cocoa'],
    emoji: '🌺',
  },
  {
    id: 2,
    name: 'Coconut Calm',
    tagline: 'Sip Into Serenity',
    description: 'Smooth coconut water meets tropical palm extract for the ultimate calm-in-a-can experience.',
    price: 3.99,
    image: '/images/premium-functional-drink-can-product-pho_8NFF2aDgVD22cQOQuDRQmw_PysVQ2KPTM-K8EewO_QGJg_sd.jpeg',
    accent: '#4db8d4',
    tag: 'New',
    ingredients: ['Coconut', 'Palm', 'Lemongrass'],
    emoji: '🥥',
  },
  {
    id: 3,
    name: 'Ginger Fire',
    tagline: 'Feel The Heat',
    description: 'Raw ginger root distilled to perfection. A fiery kick that warms from the inside out.',
    price: 3.99,
    image: '/images/Right_can__warm_amber_golden_orange_202605252229.jpeg',
    accent: '#e07b39',
    tag: 'Spicy 🔥',
    ingredients: ['Ginger Root', 'Turmeric', 'Black Pepper'],
    emoji: '🫚',
  },
  {
    id: 4,
    name: 'Zobo Burst',
    tagline: 'Bursting With Colour',
    description: 'Vibrant hibiscus flowers blended with wild raspberries. A celebration of West African botanicals.',
    price: 3.99,
    image: '/images/Left_can__deep_burgundy_crimson_color,_202605252225.jpeg',
    accent: '#c0385a',
    tag: 'Fan Fav',
    ingredients: ['Hibiscus', 'Raspberry', 'Rose Hip'],
    emoji: '🌸',
  },
  {
    id: 5,
    name: 'Tiger Nut Cream',
    tagline: 'Smooth & Nourishing',
    description: "Creamy tiger nut essence with a velvety finish. Nature's original plant-based indulgence.",
    price: 3.99,
    image: '/images/Center_can__ivory_cream_color,_brand_202605252229.jpeg',
    accent: '#b8956a',
    tag: 'Creamy',
    ingredients: ['Tiger Nut', 'Vanilla', 'Dates'],
    emoji: '🤎',
  },
];

const TESTIMONIALS = [
  { name: 'Amara J.', initial: 'A', location: 'Lagos, Nigeria', text: "I never thought I'd replace my morning coffee, but Zesti Original has me converted. The ginger kick is just perfect.", rating: 5 },
  { name: 'Sophie T.', initial: 'S', location: 'London, UK', text: "Coconut Calm is my go-to after yoga. So refreshing and I love that there's nothing artificial in it.", rating: 5 },
  { name: 'Marcus O.', initial: 'M', location: 'Accra, Ghana', text: "Zobo Burst tastes like my grandma's zobo but in a sleek can. They've absolutely nailed it.", rating: 5 },
  { name: 'Priya K.', initial: 'P', location: 'Manchester, UK', text: 'Ginger Fire is genuinely warming. Great for cold days and settling my stomach. Obsessed.', rating: 5 },
];

const PHILOSOPHY = [
  { icon: '🌿', title: '100% Natural', desc: 'Every ingredient sourced directly from nature. No synthetic additives, ever.' },
  { icon: '🚫', title: 'No Preservatives', desc: 'Fresh-tasting because we never mask nature with chemicals.' },
  { icon: '🌱', title: 'Botanically Sourced', desc: 'Hand-selected botanical ingredients from trusted sustainable farms.' },
  { icon: '🐾', title: 'Fully Vegan', desc: 'Plant-based from start to finish. Kind to animals, kind to you.' },
  { icon: '🍃', title: 'No Added Sugar', desc: 'Naturally sweetened — we let the botanicals do the talking.' },
  { icon: '✋', title: 'Small-Batch Crafted', desc: 'Made with care in small batches for consistent quality every time.' },
];

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [addedId, setAddedId] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark' | 'red'>('light');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Preloader
  const [loadingPercent, setLoadingPercent] = useState(0);
  const [showPreloader, setShowPreloader] = useState(true);
  const [preloaderActive, setPreloaderActive] = useState(true);

  // Custom cursor
  const [mousePos, setMousePos] = useState({ x: -200, y: -200 });
  const [cursorType, setCursorType] = useState<'default' | 'view' | 'add'>('default');

  // Scroll reveal refs
  const heroReveal = useScrollReveal();
  const productsReveal = useScrollReveal();
  const storyReveal = useScrollReveal();
  const philReveal = useScrollReveal();
  const reviewsReveal = useScrollReveal();
  const newsletterReveal = useScrollReveal();

  // Preloader
  useEffect(() => {
    if (loadingPercent < 100) {
      const delay = Math.random() * 80 + 20;
      const timer = setTimeout(() => {
        setLoadingPercent((prev) => Math.min(prev + Math.floor(Math.random() * 8) + 2, 100));
      }, delay);
      return () => clearTimeout(timer);
    } else {
      const hideTimer = setTimeout(() => setShowPreloader(false), 600);
      const unmountTimer = setTimeout(() => setPreloaderActive(false), 1800);
      return () => { clearTimeout(hideTimer); clearTimeout(unmountTimer); };
    }
  }, [loadingPercent]);

  // Scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Testimonials
  useEffect(() => {
    const t = setInterval(() => setTestimonialIdx(i => (i + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);

  // Lock body scroll when cart or mobile nav open
  useEffect(() => {
    document.body.style.overflow = (cartOpen || mobileNavOpen) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen, mobileNavOpen]);

  const addToCart = useCallback((product: Product, e?: React.MouseEvent) => {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    setCartItems(prev => {
      const ex = prev.find(i => i.product.id === product.id);
      return ex
        ? prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...prev, { product, quantity: 1 }];
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1600);
  }, []);

  const updateQty = (id: number, delta: number) => {
    setCartItems(prev =>
      prev.map(i => i.product.id === id ? { ...i, quantity: i.quantity + delta } : i)
        .filter(i => i.quantity > 0)
    );
  };

  const removeItem = (id: number) => setCartItems(prev => prev.filter(i => i.product.id !== id));

  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  const firstFourProducts = PRODUCTS.slice(0, 4);
  const lastProduct = PRODUCTS[4];



  return (
    <div className={styles.root}>
      {/* ─── Custom Cursor ────────────────────────────────────────────────────── */}
      <div
        className={`${styles.cursor} ${cursorType !== 'default' ? styles.cursorExpanded : ''}`}
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
        aria-hidden
      >
        {cursorType === 'view' && <span className={styles.cursorLabel}>View</span>}
        {cursorType === 'add' && <span className={styles.cursorLabel}>Add</span>}
      </div>

      {/* ─── Preloader ───────────────────────────────────────────────────────── */}
      {preloaderActive && (
        <div className={`${styles.preloader} ${!showPreloader ? styles.preloaderHidden : ''}`}>
          <div className={styles.preloaderContainer}>
            <div className={styles.preloaderImages}>
              {PRODUCTS.map((p, idx) => {
                const rotation = (idx - 2) * 8;
                const isActive = loadingPercent > idx * 20;
                return (
                  <div
                    key={p.id}
                    className={`${styles.preloaderImg} ${isActive ? styles.preloaderImgActive : ''}`}
                    style={{
                      transform: `rotate(${rotation}deg) scale(${isActive ? 1 : 0.6})`,
                      zIndex: idx,
                      backgroundImage: `url(${p.image})`,
                    }}
                  />
                );
              })}
            </div>
            <div className={styles.preloaderLogoContainer}>
              <div className={styles.preloaderWordmark}>ZESTI</div>
            </div>
            <div className={styles.preloaderPercent}>
              {loadingPercent.toString().padStart(3, '0')}
            </div>
          </div>
        </div>
      )}

      {/* ─── Mobile Nav Overlay ───────────────────────────────────────────────── */}
      {mobileNavOpen && (
        <div className={styles.mobileNavOverlay} onClick={() => setMobileNavOpen(false)}>
          <nav className={styles.mobileNav} onClick={e => e.stopPropagation()}>
            <button className={styles.mobileNavClose} onClick={() => setMobileNavOpen(false)} aria-label="Close menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <ul className={styles.mobileNavLinks}>
              {['Shop', 'Story', 'Promise', 'Reviews'].map((item, i) => (
                <li key={item} style={{ animationDelay: `${i * 0.07}s` }}>
                  <a href={`#${item.toLowerCase()}`} className={styles.mobileNavLink} onClick={() => setMobileNavOpen(false)}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <div className={styles.mobileNavBottom}>
              <div className={styles.themeSwitcher}>
                <button onClick={() => setTheme('light')} className={`${styles.themeDot} ${styles.themeDotLight}`} aria-label="Light theme" />
                <button onClick={() => setTheme('dark')} className={`${styles.themeDot} ${styles.themeDotDark}`} aria-label="Dark theme" />
                <button onClick={() => setTheme('red')} className={`${styles.themeDot} ${styles.themeDotRed}`} aria-label="Red theme" />
              </div>
            </div>
          </nav>
        </div>
      )}

      {/* ─── Navigation ──────────────────────────────────────────────────────── */}
      <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
        <div className={styles.navInner}>
          <a href="#home" className={styles.navLogo}>
            <span>Zesti</span>
            <span className={styles.navLogoDot} />
          </a>

          <ul className={styles.navLinks}>
            <li><a href="#products" className={styles.navLink}>Shop</a></li>
            <li><a href="#story" className={styles.navLink}>Story</a></li>
            <li><a href="#promise" className={styles.navLink}>Promise</a></li>
            <li><a href="#reviews" className={styles.navLink}>Reviews</a></li>
          </ul>

          <div className={styles.navRight}>
            <div className={styles.themeSwitcher}>
              <button onClick={() => setTheme('light')} className={`${styles.themeDot} ${styles.themeDotLight}`} aria-label="Light theme" />
              <button onClick={() => setTheme('dark')} className={`${styles.themeDot} ${styles.themeDotDark}`} aria-label="Dark theme" />
              <button onClick={() => setTheme('red')} className={`${styles.themeDot} ${styles.themeDotRed}`} aria-label="Red theme" />
            </div>

            <button
              className={styles.cartTrigger}
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
              id="cart-button"
            >
              <span>Bag</span>
              {cartCount > 0 && <span className={styles.cartCount}>{cartCount}</span>}
            </button>

            <button className={styles.mobileMenuBtn} onClick={() => setMobileNavOpen(true)} aria-label="Open menu">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="15" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* ─── Hero Section ────────────────────────────────────────────────────── */}
      <section className={styles.hero} id="home">
        <div
          ref={heroReveal.ref}
          className={`${styles.heroWordmarkContainer} ${heroReveal.visible ? styles.revealed : ''}`}
        >
          <div className={styles.heroWordmark}>ZESTI</div>
        </div>

        <div className={styles.heroLine} />

        <div className={styles.heroInfoRow}>
          <div className={styles.heroInfoCol1}>
            Natural Botanicals,<br />
            Poured For The Bold.
          </div>
          <div className={styles.heroInfoCol2}>
            Created to celebrate our connection with the earth&apos;s premium organic ingredients.
            Five distinct, artisanal brews curated to support balance, clarity, and pure refreshment.
            Small batch crafted. No artificial preservatives.
          </div>
          <div className={styles.heroInfoCol3}>
            <a href="#products" className={styles.heroLink}>Shop the Lineup</a>
            <span>© 2026 Zesti</span>
          </div>
        </div>
      </section>

      {/* ─── Products Grid ─────────────────────────────────────────────────── */}
      <section
        ref={productsReveal.ref}
        className={`${styles.productsSection} ${productsReveal.visible ? styles.revealed : ''}`}
        id="products"
      >
        {/* First Row: 4 Products */}
        <div className={styles.productsGrid}>
          {firstFourProducts.map((p, idx) => (
            <div
              key={p.id}
              className={styles.productCard}
              style={{ animationDelay: `${idx * 0.08}s` }}
              onMouseEnter={() => setCursorType('add')}
              onMouseLeave={() => setCursorType('default')}
              onClick={(e) => addToCart(p, e)}
            >
              <div className={styles.cardInner}>
                <div className={styles.cardFront}>
                  <img src={p.image} alt={p.name} className={styles.cardImage} />
                  <div className={styles.cardLabelContainer}>
                    <div>
                      <span className={styles.cardTag}>{p.tag}</span>
                      <h3 className={styles.cardName}>{p.name}</h3>
                    </div>
                    <span className={styles.cardPrice}>£{p.price.toFixed(2)}</span>
                  </div>
                </div>

                <div className={styles.cardBack}>
                  <div className={styles.backHeader}>
                    <span className={styles.cardTag}>{p.tag}</span>
                    <h3 className={styles.cardName}>{p.name}</h3>
                    <p className={styles.backTagline}>{p.tagline}</p>
                    <p className={styles.backDesc}>{p.description}</p>
                  </div>
                  <div className={styles.backIngredients}>
                    <p className={styles.backIngredientsLabel}>Ingredients</p>
                    <div className={styles.backIngredientsTags}>
                      {p.ingredients.map(ing => (
                        <span key={ing} className={styles.backIngTag}>{ing}</span>
                      ))}
                    </div>
                  </div>
                  <div className={styles.backFooter}>
                    <button
                      className={`${styles.cardAddBtn} ${addedId === p.id ? styles.cardAddBtnSuccess : ''}`}
                      onClick={(e) => addToCart(p, e)}
                    >
                      {addedId === p.id ? '✓ Added to Bag' : 'Quick Add +'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Second Row: Asymmetric layout */}
        <div className={styles.asymmetricRow}>
          {/* Card 5 */}
          <div
            className={styles.productCard}
            onMouseEnter={() => setCursorType('add')}
            onMouseLeave={() => setCursorType('default')}
            onClick={(e) => addToCart(lastProduct, e)}
          >
            <div className={styles.cardInner}>
              <div className={styles.cardFront}>
                <img src={lastProduct.image} alt={lastProduct.name} className={styles.cardImage} />
                <div className={styles.cardLabelContainer}>
                  <div>
                    <span className={styles.cardTag}>{lastProduct.tag}</span>
                    <h3 className={styles.cardName}>{lastProduct.name}</h3>
                  </div>
                  <span className={styles.cardPrice}>£{lastProduct.price.toFixed(2)}</span>
                </div>
              </div>

              <div className={styles.cardBack}>
                <div className={styles.backHeader}>
                  <span className={styles.cardTag}>{lastProduct.tag}</span>
                  <h3 className={styles.cardName}>{lastProduct.name}</h3>
                  <p className={styles.backTagline}>{lastProduct.tagline}</p>
                  <p className={styles.backDesc}>{lastProduct.description}</p>
                </div>
                <div className={styles.backIngredients}>
                  <p className={styles.backIngredientsLabel}>Ingredients</p>
                  <div className={styles.backIngredientsTags}>
                    {lastProduct.ingredients.map(ing => (
                      <span key={ing} className={styles.backIngTag}>{ing}</span>
                    ))}
                  </div>
                </div>
                <div className={styles.backFooter}>
                  <button
                    className={`${styles.cardAddBtn} ${addedId === lastProduct.id ? styles.cardAddBtnSuccess : ''}`}
                    onClick={(e) => addToCart(lastProduct, e)}
                  >
                    {addedId === lastProduct.id ? '✓ Added to Bag' : 'Quick Add +'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Brand banner card */}
          <div
            className={`${styles.productCard} ${styles.brandBannerCard}`}
            onMouseEnter={() => setCursorType('view')}
            onMouseLeave={() => setCursorType('default')}
          >
            <img
              src="/images/Colorful Summer Drinks.png"
              alt="Zesti Craft Drinks Collection"
              className={styles.brandBannerImage}
            />
            <div className={styles.brandBannerOverlay}>
              <div className={styles.brandBannerTop}>
                <span className={styles.brandBannerBadge}>Concept Collective</span>
                <h3 className={styles.brandBannerTitle}>
                  Crafted from the earth.<br /><em>Designed for the hand.</em>
                </h3>
              </div>
              <div className={styles.brandBannerBottom}>
                <p className={styles.brandBannerText}>
                  Our custom premium cans are manufactured using infinitely recyclable aluminium,
                  wrapped in tactile matte labeling to feel as good as they taste.
                </p>
                <a href="#story" className={styles.brandBannerLink}>Discover Story →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Marquee Strip ──────────────────────────────────────────────────── */}
      <div className={styles.marqueeSection} aria-hidden>
        <div className={styles.marqueeTrack}>
          {Array(3).fill(['Organic Infusions', 'Sustainable Sourcing', 'Vegan Recipe', 'Zero Refined Sugars', 'Premium Botanicals', 'Eco Friendly Packaging']).flat().map((w, i) => (
            <span key={i} className={styles.marqueeItem}>
              {w}
              <span className={styles.marqueeDot}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ─── Editorial Story ─────────────────────────────────────────────────── */}
      <section
        ref={storyReveal.ref}
        className={`${styles.storySection} ${storyReveal.visible ? styles.revealed : ''}`}
        id="story"
      >
        <div className={styles.storyGrid}>
          <div className={styles.storyLeft}>
            <h2 className={styles.storyHeading}>
              Born of natural tradition, <em>nurtured for you.</em>
            </h2>
          </div>
          <div className={styles.storyRight}>
            <p className={styles.storyText}>
              Zesti was born from a family legacy of blending native West African hibiscus flowers (zobo) with locally sourced ginger root and cocoa husks. We spent three years refining the extraction process, ensuring every sip contains nothing but pure botanical nourishment.
            </p>
            <p className={styles.storyText}>
              We source directly from smallholder farms in Nigeria and Ghana, establishing fair trade pricing and verifying that only pesticide-free, organic raw ingredients enter our cans.
            </p>
            <div className={styles.storyStats}>
              <div>
                <div className={styles.statVal}>100%</div>
                <div className={styles.statLabel}>Raw Organic Ingredients</div>
              </div>
              <div>
                <div className={styles.statVal}>Zero</div>
                <div className={styles.statLabel}>Synthetic Additives</div>
              </div>
              <div>
                <div className={styles.statVal}>5</div>
                <div className={styles.statLabel}>Signature Formulations</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Philosophy Cards Grid ───────────────────────────────────────────── */}
      <section
        ref={philReveal.ref}
        className={`${styles.philSection} ${philReveal.visible ? styles.revealed : ''}`}
        id="promise"
      >
        <div className={styles.philSectionHeader}>
          <h2 className={styles.philSectionTitle}>Our Promise</h2>
        </div>
        <div className={styles.philGrid}>
          {PHILOSOPHY.map((item, i) => (
            <div
              key={i}
              className={styles.philCard}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <span className={styles.philIcon}>{item.icon}</span>
              <h3 className={styles.philTitle}>{item.title}</h3>
              <p className={styles.philDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Testimonials ───────────────────────────────────────────────────── */}
      <section
        ref={reviewsReveal.ref}
        className={`${styles.reviewsSection} ${reviewsReveal.visible ? styles.revealed : ''}`}
        id="reviews"
      >
        <div className={styles.reviewsContainer}>
          <div className={styles.reviewStars}>
            {'★'.repeat(TESTIMONIALS[testimonialIdx].rating)}
          </div>
          <blockquote className={styles.reviewQuote}>
            &ldquo;{TESTIMONIALS[testimonialIdx].text}&rdquo;
          </blockquote>
          <div className={styles.reviewAuthor}>
            <div className={styles.reviewAvatar}>{TESTIMONIALS[testimonialIdx].initial}</div>
            <div className={styles.reviewMeta}>
              <p className={styles.reviewName}>{TESTIMONIALS[testimonialIdx].name}</p>
              <p className={styles.reviewLoc}>{TESTIMONIALS[testimonialIdx].location}</p>
            </div>
          </div>
          <div className={styles.reviewDots}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === testimonialIdx ? styles.dotActive : ''}`}
                onClick={() => setTestimonialIdx(i)}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Newsletter ──────────────────────────────────────────────────────── */}
      <section
        ref={newsletterReveal.ref}
        className={`${styles.newsletterSection} ${newsletterReveal.visible ? styles.revealed : ''}`}
      >
        <span className={styles.newsletterIcon}>📮</span>
        <h2 className={styles.newsletterTitle}>Stay Infused.</h2>
        <p className={styles.newsletterSub}>Subscribe to receive first access to limited seasonal runs and botanical logs.</p>

        {subscribed ? (
          <div className={styles.successMsg}>Welcome to the Zesti ledger. ✦</div>
        ) : (
          <form className={styles.emailForm} onSubmit={handleSubscribe}>
            <input
              className={styles.emailInput}
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              id="newsletter-email"
            />
            <button type="submit" className={styles.emailBtn}>Subscribe</button>
          </form>
        )}
      </section>

      {/* ─── Footer ──────────────────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrandCol}>
            <div className={styles.footerLogo}>Zesti</div>
            <p className={styles.footerTagline}>
              Premium functional craft drinks. Made with organic ingredients. Bottled for design lovers.
            </p>
            <div className={styles.socials}>
              {['Instagram', 'TikTok', 'Twitter'].map(s => (
                <a key={s} href="#" className={styles.social} aria-label={s}>
                  {s === 'Instagram' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" /></svg>}
                  {s === 'TikTok' && <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.03a8.16 8.16 0 004.77 1.52V7.1a4.85 4.85 0 01-1-.41z" /></svg>}
                  {s === 'Twitter' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" /></svg>}
                </a>
              ))}
            </div>
          </div>
          <div className={styles.footerLinksCol}>
            <div>
              <h4 className={styles.footerColHead}>Collection</h4>
              <ul className={styles.footerLinkList}>
                {PRODUCTS.map(p => (
                  <li key={p.id}><a href="#products" className={styles.footerLink}>{p.name}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className={styles.footerColHead}>Philosophy</h4>
              <ul className={styles.footerLinkList}>
                <li><a href="#story" className={styles.footerLink}>Our Story</a></li>
                <li><a href="#promise" className={styles.footerLink}>Organic Sourcing</a></li>
                <li><a href="#reviews" className={styles.footerLink}>Reviews</a></li>
              </ul>
            </div>
            <div>
              <h4 className={styles.footerColHead}>Support</h4>
              <ul className={styles.footerLinkList}>
                <li><a href="#" className={styles.footerLink}>Shipping</a></li>
                <li><a href="#" className={styles.footerLink}>Returns</a></li>
                <li><a href="#" className={styles.footerLink}>Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2026 Zesti Drinks Ltd. All rights reserved.</p>
          <div className={styles.footerLegal}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </footer>

      {/* ─── Cart Sidebar ────────────────────────────────────────────────────── */}
      {cartOpen && <div className={styles.cartOverlay} onClick={() => setCartOpen(false)} />}
      <aside className={`${styles.cartSidebar} ${cartOpen ? styles.cartSidebarOpen : ''}`} aria-label="Shopping cart">
        <div className={styles.cartHead}>
          <h3 className={styles.cartTitle}>
            <span>Your Bag</span>
            {cartCount > 0 && <span className={styles.cartCount}>{cartCount}</span>}
          </h3>
          <button className={styles.cartClose} onClick={() => setCartOpen(false)} aria-label="Close cart">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className={styles.cartEmpty}>
            <div className={styles.cartEmptyIcon}>🛒</div>
            <p>Your bag is empty.</p>
            <button className={styles.cartEmptyBtn} onClick={() => setCartOpen(false)}>Shop Collection</button>
          </div>
        ) : (
          <>
            <div className={styles.cartList}>
              {cartItems.map(item => (
                <div key={item.product.id} className={styles.cartItem}>
                  <div
                    className={styles.cartItemAccent}
                    style={{ backgroundImage: `url(${item.product.image})` }}
                  />
                  <div className={styles.cartItemInfo}>
                    <p className={styles.cartItemName}>{item.product.name}</p>
                    <p className={styles.cartItemPrice}>£{(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className={styles.qtyGroup}>
                    <button className={styles.qtyBtn} onClick={() => updateQty(item.product.id, -1)}>−</button>
                    <span className={styles.qtyVal}>{item.quantity}</span>
                    <button className={styles.qtyBtn} onClick={() => updateQty(item.product.id, 1)}>+</button>
                  </div>
                  <button className={styles.removeBtn} onClick={() => removeItem(item.product.id)} aria-label="Remove item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            <div className={styles.cartFoot}>
              <div className={styles.cartRow}>
                <span className={styles.cartLabel}>Subtotal</span>
                <span className={styles.cartTotal}>£{cartTotal.toFixed(2)}</span>
              </div>
              <p className={styles.cartShip}>Free delivery on orders over £25</p>
              <button className={styles.checkoutBtn}>
                <span>Proceed to Checkout</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
