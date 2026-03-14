import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// ─── DATA ───────────────────────────────────────────
const PRODUCTS = [
  { id:1, name:'Blue Denim Jacket', price:999, original:1999, img:'🧥', seller:'FashionStore', category:'men', rating:4.5, reviews:128, sizes:['S','M','L','XL'], colors:['Blue','Black'], pack:false },
  { id:2, name:'Red Floral Dress', price:1299, original:2499, img:'👗', seller:'TrendyShop', category:'women', rating:4.8, reviews:256, sizes:['XS','S','M','L'], colors:['Red','Pink'], pack:false },
  { id:3, name:'White Sneakers', price:799, original:1499, img:'👟', seller:'ShoeWorld', category:'men', rating:4.3, reviews:89, sizes:['6','7','8','9','10'], colors:['White','Grey'], pack:false },
  { id:4, name:'Black T-Shirt (Pack of 4)', price:999, original:1999, img:'👕', seller:'BasicWear', category:'men', rating:4.1, reviews:312, sizes:['S','M','L','XL','XXL'], colors:['Black','White','Navy'], pack:true },
  { id:5, name:'Leather Handbag', price:1599, original:2999, img:'👜', seller:'LuxuryBags', category:'accessories', rating:4.9, reviews:67, sizes:['One Size'], colors:['Brown','Black'], pack:false },
  { id:6, name:'Slim Fit Jeans', price:899, original:1799, img:'👖', seller:'DenimCo', category:'men', rating:4.4, reviews:198, sizes:['28','30','32','34','36'], colors:['Blue','Black','Grey'], pack:false },
  { id:7, name:'Floral Kurti (Pack of 3)', price:649, original:1299, img:'👘', seller:'EthnicWear', category:'women', rating:4.6, reviews:445, sizes:['S','M','L','XL'], colors:['Yellow','Pink','Green'], pack:true },
  { id:8, name:'Kids Cartoon Tee', price:299, original:599, img:'🎽', seller:'KidsFashion', category:'kids', rating:4.7, reviews:223, sizes:['2Y','4Y','6Y','8Y'], colors:['Red','Blue','Yellow'], pack:false },
  { id:9, name:'Gold Necklace Set', price:2499, original:4999, img:'📿', seller:'JewelHub', category:'accessories', rating:4.8, reviews:156, sizes:['One Size'], colors:['Gold','Silver'], pack:false },
  { id:10, name:'Winter Hoodie', price:1199, original:2399, img:'🧣', seller:'WinterWear', category:'women', rating:4.5, reviews:334, sizes:['S','M','L','XL'], colors:['Grey','Black','Maroon'], pack:false },
  { id:11, name:'Polo T-Shirts (Pack of 4)', price:999, original:1999, img:'🧤', seller:'ActiveGear', category:'men', rating:4.2, reviews:178, sizes:['S','M','L','XL'], colors:['Black','Blue','Red'], pack:true },
  { id:12, name:'Girls Frock', price:549, original:1099, img:'👒', seller:'KidsFashion', category:'kids', rating:4.6, reviews:267, sizes:['2Y','4Y','6Y','8Y','10Y'], colors:['Pink','Purple','White'], pack:false },
  { id:13, name:'Cotton Linen Shirt (Pack of 4)', price:999, original:2999, img:'👔', seller:'LegacyShirts', category:'men', rating:4.7, reviews:389, sizes:['S','M','L','XL','XXL'], colors:['White','Blue','Grey'], pack:true },
  { id:14, name:'Seamless Bra (Pack of 6)', price:699, original:1999, img:'🎀', seller:'ComfortWear', category:'women', rating:4.8, reviews:512, sizes:['32','34','36','38'], colors:['Black','Skin','White'], pack:true },
  { id:15, name:'Sports Shorts', price:499, original:999, img:'🩲', seller:'SportZone', category:'men', rating:4.3, reviews:145, sizes:['S','M','L','XL'], colors:['Black','Blue','Red'], pack:false },
  { id:16, name:'Ethnic Saree', price:1899, original:3799, img:'🥻', seller:'EthnicWear', category:'women', rating:4.9, reviews:203, sizes:['Free Size'], colors:['Red','Blue','Green','Pink'], pack:false },
];

const REVIEWS = [
  { id:1, name:'Rahul S.', rating:5, text:'Amazing quality! The pack of 4 shirts is great value for money. Fast delivery too!', date:'2 days ago' },
  { id:2, name:'Priya M.', rating:5, text:'Loved the floral kurti set. Exactly as shown. Will order again!', date:'5 days ago' },
  { id:3, name:'Amit K.', rating:4, text:'Good quality products. Delivery was quick. Happy with my purchase.', date:'1 week ago' },
  { id:4, name:'Sneha R.', rating:5, text:'Best fashion website! Great deals and super fast shipping. Highly recommend!', date:'2 weeks ago' },
];

// ─── HELPERS ────────────────────────────────────────
const discount = (p, o) => Math.round(((o - p) / o) * 100);
const Stars = ({ r }) => <span className="product-rating">{'★'.repeat(Math.floor(r))}{'☆'.repeat(5-Math.floor(r))} {r}</span>;

// ─── APP ─────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);
  const [category, setCategory] = useState('all');
  const [selProduct, setSelProduct] = useState(null);
  const [selSize, setSelSize] = useState('');
  const [selColor, setSelColor] = useState('');
  const [search, setSearch] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authTab, setAuthTab] = useState('login');
  const [authStep, setAuthStep] = useState('form'); // form | otp | success
  const [loginForm, setLoginForm] = useState({ email:'', password:'' });
  const [regForm, setRegForm] = useState({ name:'', email:'', password:'', confirm:'', role:'buyer' });
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotStep, setForgotStep] = useState('email'); // email | otp | reset
  const [otp, setOtp] = useState(['','','','','','']);
  const [newPass, setNewPass] = useState('');
  const [payStep, setPayStep] = useState(1);
  const [payMethod, setPayMethod] = useState('cod');
  const [ordered, setOrdered] = useState(false);
  const [toast, setToast] = useState(null);
  const [sortBy, setSortBy] = useState('newest');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [newsletter, setNewsletter] = useState('');
  const [trackingId, setTrackingId] = useState('');
  const otpRefs = useRef([]);

  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);

  useEffect(() => { window.scrollTo(0,0); }, [page]);

  const showToast = (msg, type='') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const navTo = (p) => { setPage(p); setMenuOpen(false); };

  const goProduct = (p) => { setSelProduct(p); setSelSize(''); setSelColor(''); navTo('product'); };

  // Cart
  const addToCart = (product, size, color) => {
    if (!size || !color) { showToast('⚠️ Please select size and color!', 'error'); return; }
    const exists = cart.find(i => i.id===product.id && i.size===size && i.color===color);
    if (exists) setCart(cart.map(i => i.id===product.id && i.size===size && i.color===color ? {...i, qty:i.qty+1} : i));
    else setCart([...cart, {...product, qty:1, size, color}]);
    showToast('✅ Added to cart!', 'success');
    navTo('shop');
  };

  const removeFromCart = (id, size, color) => setCart(cart.filter(i => !(i.id===id && i.size===size && i.color===color)));
  const updateQty = (id, size, color, qty) => {
    if (qty < 1) removeFromCart(id, size, color);
    else setCart(cart.map(i => i.id===id && i.size===size && i.color===color ? {...i, qty} : i));
  };

  const toggleWishlist = (product) => {
    if (wishlist.find(i => i.id===product.id)) { setWishlist(wishlist.filter(i => i.id!==product.id)); showToast('Removed from wishlist'); }
    else { setWishlist([...wishlist, product]); showToast('❤️ Added to wishlist!', 'success'); }
  };

  const cartTotal = cart.reduce((s,i) => s + i.price*i.qty, 0);
  const cartCount = cart.reduce((s,i) => s + i.qty, 0);
  const delivery = cartTotal > 999 ? 0 : 50;

  // Filter products
  const products = PRODUCTS
    .filter(p => category==='all' || p.category===category)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a,b) => sortBy==='price_asc' ? a.price-b.price : sortBy==='price_desc' ? b.price-a.price : sortBy==='rating' ? b.rating-a.rating : b.id-a.id);

  // Auth
  const handleLogin = () => {
    if (!loginForm.email || !loginForm.password) { showToast('⚠️ Please fill all fields!', 'error'); return; }
    if (!loginForm.email.includes('@')) { showToast('⚠️ Enter valid email!', 'error'); return; }
    setUser({ name: loginForm.email.split('@')[0], email: loginForm.email, role:'buyer' });
    showToast('✅ Login successful! Welcome back!', 'success');
    navTo('home');
  };

  const handleRegister = () => {
    if (!regForm.name || !regForm.email || !regForm.password) { showToast('⚠️ Please fill all fields!', 'error'); return; }
    if (!regForm.email.includes('@')) { showToast('⚠️ Enter valid email!', 'error'); return; }
    if (regForm.password !== regForm.confirm) { showToast('⚠️ Passwords do not match!', 'error'); return; }
    if (regForm.password.length < 6) { showToast('⚠️ Password must be 6+ characters!', 'error'); return; }
    setAuthStep('otp');
    showToast('📧 OTP sent to your email!');
  };

  const verifyRegOtp = () => {
    const otpVal = otp.join('');
    if (otpVal.length < 6) { showToast('⚠️ Enter complete OTP!', 'error'); return; }
    setUser({ name:regForm.name, email:regForm.email, role:regForm.role });
    showToast('✅ Account verified! Welcome!', 'success');
    setAuthStep('form');
    navTo('home');
  };

  const handleForgotSend = () => {
    if (!forgotEmail || !forgotEmail.includes('@')) { showToast('⚠️ Enter valid email!', 'error'); return; }
    setForgotStep('otp');
    showToast('📧 OTP sent to '+forgotEmail);
  };

  const verifyForgotOtp = () => {
    const otpVal = otp.join('');
    if (otpVal.length < 6) { showToast('⚠️ Enter complete OTP!', 'error'); return; }
    setForgotStep('reset');
    setOtp(['','','','','','']);
  };

  const resetPassword = () => {
    if (newPass.length < 6) { showToast('⚠️ Password must be 6+ characters!', 'error'); return; }
    showToast('✅ Password reset successfully!', 'success');
    setForgotStep('email');
    setForgotEmail('');
    setNewPass('');
    setAuthTab('login');
  };

  // OTP Input handler
  const handleOtpChange = (i, val) => {
    if (!/^\d*$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[i] = val;
    setOtp(newOtp);
    if (val && i < 5) otpRefs.current[i+1]?.focus();
  };
  const handleOtpKey = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) otpRefs.current[i-1]?.focus();
  };

  const OtpInput = ({ onVerify, onResend }) => (
    <div>
      <p style={{textAlign:'center',fontSize:'14px',color:'#666',marginBottom:'20px'}}>Enter 6-digit OTP sent to your email</p>
      <div className="otp-inputs">
        {otp.map((v,i) => (
          <input key={i} ref={el => otpRefs.current[i]=el} className="otp-input" maxLength={1} value={v}
            onChange={e => handleOtpChange(i, e.target.value)} onKeyDown={e => handleOtpKey(i, e)} />
        ))}
      </div>
      <p className="otp-timer">Didn't receive? <button className="auth-link" onClick={() => { setOtp(['','','','','','']); showToast('📧 OTP resent!'); }}>Resend OTP</button></p>
      <button className="btn-primary" style={{width:'100%',padding:'14px',fontSize:'15px'}} onClick={onVerify}>Verify OTP ✅</button>
    </div>
  );

  // ── RENDER ──────────────────────────────────────────
  return (
    <div style={{minHeight:'100vh', paddingBottom: isMobile ? '0' : '0'}}>

      {/* TOAST */}
      {toast && <div className={`toast ${toast.type}`}>{toast.msg}</div>}

      {/* TOP BANNER */}
      <div className="top-banner">
        🚚 <span>FREE SHIPPING</span> on orders above ₹999 &nbsp;|&nbsp; 💳 <span>COD AVAILABLE</span> &nbsp;|&nbsp; 🔄 <span>EASY RETURNS</span>
      </div>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo" onClick={() => navTo('home')}>
          👗 Fashion<span>Hub</span>
        </div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => navTo('home')}>Home</button>
          <button className="nav-link" onClick={() => { setCategory('all'); navTo('shop'); }}>Shop</button>
          <button className="nav-link" onClick={() => navTo('track')}>Track Order</button>
          <button className="nav-link" onClick={() => navTo('contact')}>Contact</button>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:'5px'}}>
          {user && <button className="nav-icon-btn" onClick={() => navTo('wishlist')}>❤️<span className="badge">{wishlist.length}</span></button>}
          <button className="nav-icon-btn" onClick={() => navTo('cart')}>🛒{cartCount>0 && <span className="badge">{cartCount}</span>}</button>
          {user ? (
            <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
              <span style={{fontSize:'13px',fontWeight:'600',color:'#666',display: isMobile?'none':'block'}}>Hi, {user.name}! 👋</span>
              <button className="btn-primary" style={{padding:'8px 16px',fontSize:'13px'}} onClick={() => { setUser(null); navTo('home'); }}>Logout</button>
            </div>
          ) : <button className="btn-primary" style={{padding:'8px 18px',fontSize:'13px'}} onClick={() => { setAuthTab('login'); setAuthStep('form'); setForgotStep('email'); navTo('auth'); }}>Login</button>}
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {[['home','🏠 Home'],['shop','🛍️ Shop'],['track','📦 Track Order'],['contact','📞 Contact']].map(([p,l]) => (
          <button key={p} className="mobile-nav-link" onClick={() => { setCategory('all'); navTo(p); }}>{l}</button>
        ))}
        {user && <button className="mobile-nav-link" onClick={() => navTo('wishlist')}>❤️ Wishlist ({wishlist.length})</button>}
        <button className="mobile-nav-link" onClick={() => navTo('cart')}>🛒 Cart ({cartCount})</button>
        {user
          ? <button className="btn-primary" style={{width:'100%',marginTop:'10px',padding:'12px'}} onClick={() => { setUser(null); navTo('home'); }}>Logout</button>
          : <button className="btn-primary" style={{width:'100%',marginTop:'10px',padding:'12px'}} onClick={() => { setAuthTab('login'); setAuthStep('form'); navTo('auth'); }}>Login / Register</button>
        }
      </div>

      {/* ── HOME ── */}
      {page==='home' && (
        <div className="page fade-in">
          {/* Hero */}
          <div className="hero">
            <div className="hero-badge">✨ NEW ARRIVALS 2026</div>
            <h1>Discover Your<br/><span>Perfect Style</span></h1>
            <p>Shop from 500+ products across 100+ sellers. Best prices guaranteed!</p>
            <div className="hero-btns">
              <button className="btn-primary hero-btn" onClick={() => navTo('shop')}>Shop Now 🛍️</button>
              {!user && <button className="btn-outline hero-btn" style={{borderColor:'white',color:'white'}} onClick={() => { setAuthTab('register'); setAuthStep('form'); navTo('auth'); }}>Become a Seller</button>}
            </div>
          </div>

          {/* Stats */}
          <div className="stats">
            {[['500+','Products'],['100+','Sellers'],['50K+','Happy Buyers'],['4.8★','Avg Rating'],['COD','Available']].map(([n,l]) => (
              <div key={l} className="stat-item"><div className="stat-num">{n}</div><div className="stat-label">{l}</div></div>
            ))}
          </div>

          {/* Categories */}
          <div className="section">
            <div className="section-header">
              <div><div className="section-title">Shop by Category</div><div className="section-subtitle">Find exactly what you're looking for</div></div>
            </div>
            <div className="cat-grid">
              {[['👨','Men','men','120+ Products'],['👩','Women','women','200+ Products'],['👧','Kids','kids','80+ Products'],['👜','Accessories','accessories','100+ Products']].map(([icon,name,cat,count]) => (
                <div key={cat} className="cat-card" onClick={() => { setCategory(cat); navTo('shop'); }}>
                  <div className="cat-icon">{icon}</div>
                  <div className="cat-name">{name}</div>
                  <div className="cat-count">{count}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Announcement */}
          <div className="announcement">
            🎉 SALE UP TO 70% OFF! Use code <strong>FASHION20</strong> for extra 20% off on orders above ₹999!
          </div>

          {/* Best Sellers */}
          <div className="section">
            <div className="section-header">
              <div><div className="section-title">Best Sellers 🔥</div><div className="section-subtitle">Most popular products this week</div></div>
              <button className="view-all" onClick={() => navTo('shop')}>View All →</button>
            </div>
            <div className="products-grid">
              {PRODUCTS.slice(0,8).map(p => (
                <div key={p.id} className="product-card" onClick={() => goProduct(p)}>
                  <div className="product-img">
                    <span className="sale-badge">-{discount(p.price,p.original)}%</span>
                    {p.pack && <span style={{position:'absolute',top:'10px',right:'40px',background:'#1a1a2e',color:'white',fontSize:'9px',fontWeight:'700',padding:'3px 6px',borderRadius:'4px'}}>PACK</span>}
                    <button className="wishlist-btn" onClick={e => { e.stopPropagation(); toggleWishlist(p); }}>{wishlist.find(i=>i.id===p.id)?'❤️':'🤍'}</button>
                    {p.img}
                  </div>
                  <div className="product-info">
                    <div className="product-name">{p.name}</div>
                    <div className="product-seller">by {p.seller}</div>
                    <Stars r={p.rating} />
                    <div className="product-price">
                      <div style={{display:'flex',alignItems:'center',gap:'5px',flexWrap:'wrap'}}>
                        <span className="price-new">₹{p.price}</span>
                        <span className="price-old">₹{p.original}</span>
                      </div>
                      <button className="add-cart-btn" onClick={e => { e.stopPropagation(); goProduct(p); }}>View</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="why-us">
            <div style={{textAlign:'center',maxWidth:'1100px',margin:'0 auto'}}>
              <div className="section-title" style={{textAlign:'center'}}>Why Choose FashionHub?</div>
              <div className="section-subtitle" style={{textAlign:'center'}}>We make fashion accessible for everyone</div>
              <div className="why-us-grid">
                {[['🚚','Fast Shipping','Delivered in 3-5 days'],['💵','Cash on Delivery','Pay when you receive'],['🔄','Easy Returns','7-day return policy'],['🔒','Secure Payments','100% safe checkout']].map(([icon,title,desc]) => (
                  <div key={title} className="why-item">
                    <div className="why-icon">{icon}</div>
                    <div className="why-title">{title}</div>
                    <div className="why-desc">{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="section">
            <div className="section-header">
              <div><div className="section-title">Customer Reviews ⭐</div><div className="section-subtitle">What our customers say</div></div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(250px,1fr))',gap:'15px'}}>
              {REVIEWS.map(r => (
                <div key={r.id} className="review-card">
                  <div className="reviewer">
                    <div className="reviewer-avatar">{r.name[0]}</div>
                    <div><div className="reviewer-name">{r.name}</div><div className="review-date">{r.date}</div></div>
                    <div style={{marginLeft:'auto',color:'#f59e0b',fontSize:'13px'}}>{'★'.repeat(r.rating)}</div>
                  </div>
                  <div className="review-text">"{r.text}"</div>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="newsletter">
            <h2>Subscribe & Save Big! 📧</h2>
            <p>Get exclusive deals, new arrivals and flash sale alerts!</p>
            <div className="newsletter-form">
              <input className="newsletter-input" placeholder="Enter your email address" value={newsletter} onChange={e=>setNewsletter(e.target.value)} />
              <button className="btn-primary" style={{padding:'13px 25px'}} onClick={() => { if(newsletter.includes('@')){ showToast('✅ Subscribed!','success'); setNewsletter(''); } else showToast('⚠️ Enter valid email','error'); }}>Subscribe</button>
            </div>
          </div>

          {/* Footer */}
          <footer className="footer">
            <div className="footer-grid">
              <div>
                <div className="footer-title">👗 FashionHub</div>
                <p style={{fontSize:'13px',lineHeight:'1.7',marginBottom:'10px'}}>Your one-stop fashion marketplace. Buy & sell clothes from 100+ sellers across India.</p>
                <div style={{fontSize:'13px'}}>📧 support@fashionhub.in<br/>📞 1800-XXX-XXXX</div>
              </div>
              <div>
                <div className="footer-title">Quick Links</div>
                {[['Home','home'],['Shop','shop'],['Track Order','track'],['Contact Us','contact']].map(([l,p]) => (
                  <button key={p} className="footer-link" onClick={() => navTo(p)}>{l}</button>
                ))}
              </div>
              <div>
                <div className="footer-title">Customer Support</div>
                {['Return Policy','Refund Policy','Shipping Policy','Privacy Policy','Terms of Service'].map(l => (
                  <button key={l} className="footer-link" onClick={() => navTo('faq')}>{l}</button>
                ))}
              </div>
              <div>
                <div className="footer-title">Categories</div>
                {[['Men','men'],['Women','women'],['Kids','kids'],['Accessories','accessories']].map(([l,c]) => (
                  <button key={c} className="footer-link" onClick={() => { setCategory(c); navTo('shop'); }}>{l}</button>
                ))}
              </div>
            </div>
            <div className="footer-bottom">
              <span>© 2026 FashionHub. All rights reserved.</span>
              <span>🇮🇳 Made in India | INR</span>
            </div>
          </footer>
        </div>
      )}

      {/* ── SHOP ── */}
      {page==='shop' && (
        <div className="page fade-in">
          <div className="page-container">
            <div className="page-title-row">
              <button className="back-btn" onClick={() => navTo('home')}>← Home</button>
              <h1 className="page-title">All Products</h1>
            </div>
            <div className="filter-bar">
              <input className="search-input" placeholder="🔍 Search products..." value={search} onChange={e=>setSearch(e.target.value)} />
              {['all','men','women','kids','accessories'].map(c => (
                <button key={c} className={`filter-btn ${category===c?'active':''}`} onClick={() => setCategory(c)}>
                  {c.charAt(0).toUpperCase()+c.slice(1)}
                </button>
              ))}
              <select className="sort-select" value={sortBy} onChange={e=>setSortBy(e.target.value)}>
                <option value="newest">Newest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
            <p style={{color:'#666',fontSize:'13px',marginBottom:'20px'}}>{products.length} products found</p>
            {products.length === 0 ? (
              <div className="empty-state"><div className="empty-icon">🔍</div><div className="empty-title">No products found</div><div className="empty-desc">Try different filters</div><button className="btn-primary" onClick={() => { setSearch(''); setCategory('all'); }}>Clear Filters</button></div>
            ) : (
              <div className="products-grid">
                {products.map(p => (
                  <div key={p.id} className="product-card" onClick={() => goProduct(p)}>
                    <div className="product-img">
                      <span className="sale-badge">-{discount(p.price,p.original)}%</span>
                      {p.pack && <span style={{position:'absolute',top:'10px',right:'40px',background:'#1a1a2e',color:'white',fontSize:'9px',fontWeight:'700',padding:'3px 6px',borderRadius:'4px'}}>PACK</span>}
                      <button className="wishlist-btn" onClick={e => { e.stopPropagation(); toggleWishlist(p); }}>{wishlist.find(i=>i.id===p.id)?'❤️':'🤍'}</button>
                      {p.img}
                    </div>
                    <div className="product-info">
                      <div className="product-name">{p.name}</div>
                      <div className="product-seller">by {p.seller}</div>
                      <Stars r={p.rating} />
                      <div className="product-price">
                        <div style={{display:'flex',alignItems:'center',gap:'4px',flexWrap:'wrap'}}>
                          <span className="price-new">₹{p.price}</span>
                          <span className="price-old">₹{p.original}</span>
                        </div>
                        <button className="add-cart-btn" onClick={e => { e.stopPropagation(); goProduct(p); }}>View</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── PRODUCT DETAIL ── */}
      {page==='product' && selProduct && (
        <div className="page fade-in">
          <div className="product-detail-page">
            <button className="back-btn" onClick={() => navTo('shop')}>← Back to Shop</button>
            <div className="product-detail-card">
              <div className="product-detail-img">{selProduct.img}</div>
              <div className="product-detail-info">
                <div style={{display:'flex',gap:'8px',marginBottom:'8px',flexWrap:'wrap'}}>
                  <span style={{background:'#e94560',color:'white',fontSize:'11px',fontWeight:'700',padding:'4px 10px',borderRadius:'6px'}}>-{discount(selProduct.price,selProduct.original)}% OFF</span>
                  {selProduct.pack && <span style={{background:'#1a1a2e',color:'white',fontSize:'11px',fontWeight:'700',padding:'4px 10px',borderRadius:'6px'}}>PACK DEAL</span>}
                </div>
                <p style={{color:'#666',fontSize:'13px'}}>by {selProduct.seller}</p>
                <h2 style={{fontSize:'clamp(18px,3vw,24px)',fontWeight:'700',margin:'5px 0 10px',color:'#1a1a2e'}}>{selProduct.name}</h2>
                <Stars r={selProduct.rating} />
                <p style={{color:'#999',fontSize:'12px',marginBottom:'15px'}}>{selProduct.reviews} customer reviews</p>
                <div style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'20px'}}>
                  <span style={{fontSize:'30px',fontWeight:'800',color:'#e94560'}}>₹{selProduct.price}</span>
                  <span style={{fontSize:'16px',color:'#999',textDecoration:'line-through'}}>₹{selProduct.original}</span>
                  <span style={{fontSize:'14px',fontWeight:'600',color:'#22c55e'}}>{discount(selProduct.price,selProduct.original)}% off</span>
                </div>
                <div style={{marginBottom:'18px'}}>
                  <p style={{fontWeight:'600',marginBottom:'10px',fontSize:'14px'}}>Select Size:</p>
                  <div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>
                    {selProduct.sizes.map(s => <button key={s} className={`size-btn ${selSize===s?'active':''}`} onClick={() => setSelSize(s)}>{s}</button>)}
                  </div>
                </div>
                <div style={{marginBottom:'22px'}}>
                  <p style={{fontWeight:'600',marginBottom:'10px',fontSize:'14px'}}>Select Color:</p>
                  <div style={{display:'flex',gap:'8px',flexWrap:'wrap'}}>
                    {selProduct.colors.map(c => <button key={c} className={`color-btn ${selColor===c?'active':''}`} onClick={() => setSelColor(c)}>{c}</button>)}
                  </div>
                </div>
                <div style={{display:'flex',gap:'10px',marginBottom:'15px'}}>
                  <button className="btn-primary" style={{flex:1,padding:'13px',fontSize:'15px'}} onClick={() => addToCart(selProduct,selSize,selColor)}>🛒 Add to Cart</button>
                  <button onClick={() => toggleWishlist(selProduct)} style={{padding:'13px 16px',border:'2px solid #e94560',borderRadius:'8px',background:'white',fontSize:'20px',cursor:'pointer',transition:'all 0.2s'}}>
                    {wishlist.find(i=>i.id===selProduct.id)?'❤️':'🤍'}
                  </button>
                </div>
                <div className="trust-badges">
                  <div className="trust-badge">✅ Free delivery on orders above ₹999</div>
                  <div className="trust-badge">🔄 Easy 7-day returns & exchanges</div>
                  <div className="trust-badge">🔒 100% Secure payments</div>
                  <div className="trust-badge">💵 Cash on delivery available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── CART ── */}
      {page==='cart' && (
        <div className="page fade-in">
          <div className="cart-page">
            <div className="page-title-row">
              <button className="back-btn" onClick={() => navTo('shop')}>← Shop</button>
              <h1 className="page-title">🛒 Cart ({cartCount})</h1>
            </div>
            {cart.length===0 ? (
              <div className="empty-state"><div className="empty-icon">🛒</div><div className="empty-title">Cart is empty!</div><div className="empty-desc">Add some products to get started</div><button className="btn-primary" onClick={() => navTo('shop')}>Start Shopping</button></div>
            ) : (
              <div>
                {cart.map((item,i) => (
                  <div key={i} className="cart-item">
                    <div className="cart-img">{item.img}</div>
                    <div className="cart-info">
                      <div className="cart-name">{item.name}</div>
                      <div className="cart-meta">Size: {item.size} | Color: {item.color}</div>
                      <div className="cart-meta">by {item.seller}</div>
                    </div>
                    <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'8px'}}>
                      <div className="qty-controls">
                        <button className="qty-btn" onClick={() => updateQty(item.id,item.size,item.color,item.qty-1)}>−</button>
                        <span style={{fontWeight:'700',minWidth:'20px',textAlign:'center'}}>{item.qty}</span>
                        <button className="qty-btn" onClick={() => updateQty(item.id,item.size,item.color,item.qty+1)}>+</button>
                      </div>
                      <span style={{color:'#e94560',fontWeight:'700',fontSize:'16px'}}>₹{item.price*item.qty}</span>
                    </div>
                    <button onClick={() => removeFromCart(item.id,item.size,item.color)} style={{background:'none',border:'none',fontSize:'18px',color:'#ef4444',cursor:'pointer',padding:'5px'}}>🗑️</button>
                  </div>
                ))}
                <div className="cart-summary">
                  <div className="summary-row"><span style={{color:'#666'}}>Subtotal ({cartCount} items)</span><span>₹{cartTotal}</span></div>
                  <div className="summary-row"><span style={{color:'#666'}}>Delivery Charges</span><span style={{color:delivery===0?'#22c55e':'#333'}}>{delivery===0?'FREE':'₹'+delivery}</span></div>
                  {delivery===0 && <div style={{background:'#f0fff4',padding:'8px 12px',borderRadius:'8px',fontSize:'12px',color:'#166534',marginBottom:'10px'}}>🎉 You saved ₹50 on delivery!</div>}
                  <div className="summary-row summary-total"><span>Total Amount</span><span style={{color:'#e94560'}}>₹{cartTotal+delivery}</span></div>
                  <button className="btn-primary" style={{width:'100%',padding:'14px',fontSize:'15px',marginTop:'5px'}}
                    onClick={() => { if(!user){ showToast('⚠️ Please login to checkout!','error'); setAuthTab('login'); navTo('auth'); } else { setPayStep(1); setOrdered(false); navTo('checkout'); } }}>
                    Proceed to Checkout →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── CHECKOUT ── */}
      {page==='checkout' && (
        <div className="page fade-in">
          <div className="checkout-page">
            <div className="page-title-row">
              <button className="back-btn" onClick={() => navTo('cart')}>← Cart</button>
              <h1 className="page-title">Checkout</h1>
            </div>
            {ordered ? (
              <div className="success-card">
                <div className="success-icon">🎉</div>
                <div className="success-title">Order Placed Successfully!</div>
                <p style={{color:'#666',marginBottom:'8px'}}>Thank you for shopping with FashionHub!</p>
                <p style={{color:'#999',fontSize:'13px',marginBottom:'8px'}}>Order ID: <strong>#FH{Date.now().toString().slice(-6)}</strong></p>
                <p style={{color:'#999',fontSize:'13px',marginBottom:'25px'}}>Estimated delivery: 3-5 business days</p>
                <div style={{display:'flex',gap:'10px',justifyContent:'center',flexWrap:'wrap'}}>
                  <button className="btn-primary" style={{padding:'12px 25px'}} onClick={() => navTo('track')}>Track Order 📦</button>
                  <button className="btn-outline" style={{padding:'12px 25px'}} onClick={() => navTo('home')}>Continue Shopping</button>
                </div>
              </div>
            ) : (
              <div className="checkout-card">
                <div className="steps">
                  {['Address','Payment','Confirm'].map((s,i) => (
                    <React.Fragment key={s}>
                      <div className="step">
                        <div className={`step-circle ${payStep>i+1?'done':payStep===i+1?'active':'pending'}`}>{payStep>i+1?'✓':i+1}</div>
                        <span className="step-label" style={{color:payStep===i+1?'#e94560':'#999'}}>{s}</span>
                      </div>
                      {i<2 && <div className={`step-line ${payStep>i+1?'done':''}`}/>}
                    </React.Fragment>
                  ))}
                </div>

                {payStep===1 && (
                  <div>
                    <h3 style={{marginBottom:'18px',fontSize:'16px',fontWeight:'700'}}>📍 Delivery Address</h3>
                    <input className="form-input" placeholder="Full Name *" style={{marginBottom:'12px'}} />
                    <input className="form-input" placeholder="Phone Number *" style={{marginBottom:'12px'}} />
                    <input className="form-input" placeholder="Address Line 1 *" style={{marginBottom:'12px'}} />
                    <input className="form-input" placeholder="Address Line 2 (Optional)" style={{marginBottom:'12px'}} />
                    <div style={{display:'flex',gap:'10px'}}>
                      <input className="form-input" placeholder="City *" style={{flex:1}} />
                      <input className="form-input" placeholder="PIN Code *" style={{flex:1}} />
                    </div>
                    <select className="form-input" style={{marginTop:'12px',marginBottom:'18px'}}>
                      <option>Gujarat</option><option>Maharashtra</option><option>Delhi</option><option>Karnataka</option><option>Tamil Nadu</option><option>Rajasthan</option>
                    </select>
                    <button className="btn-primary" style={{width:'100%',padding:'14px'}} onClick={() => setPayStep(2)}>Continue to Payment →</button>
                  </div>
                )}

                {payStep===2 && (
                  <div>
                    <h3 style={{marginBottom:'18px',fontSize:'16px',fontWeight:'700'}}>💳 Payment Method</h3>
                    {[['cod','💵','Cash on Delivery','Pay when you receive'],['upi','📱','UPI Payment','GooglePay, PhonePe, Paytm'],['card','💳','Credit / Debit Card','All major cards accepted'],['netbanking','🏦','Net Banking','All major banks']].map(([m,icon,label,desc]) => (
                      <div key={m} className={`payment-option ${payMethod===m?'active':''}`} onClick={() => setPayMethod(m)}>
                        <span className="payment-icon">{icon}</span>
                        <div><div className="payment-label">{label}</div><div style={{fontSize:'11px',color:'#999'}}>{desc}</div></div>
                        {payMethod===m && <span className="check-mark">✓</span>}
                      </div>
                    ))}
                    {payMethod==='card' && (
                      <div style={{padding:'15px',background:'#f8f9fa',borderRadius:'10px',marginTop:'10px'}}>
                        <input className="form-input" placeholder="Card Number (1234 5678 9012 3456)" style={{marginBottom:'10px'}} />
                        <div style={{display:'flex',gap:'10px'}}>
                          <input className="form-input" placeholder="MM/YY" style={{flex:1}} />
                          <input className="form-input" placeholder="CVV" type="password" style={{flex:1}} />
                        </div>
                        <input className="form-input" placeholder="Name on Card" style={{marginTop:'10px'}} />
                      </div>
                    )}
                    {payMethod==='upi' && (
                      <div style={{padding:'15px',background:'#f8f9fa',borderRadius:'10px',marginTop:'10px'}}>
                        <input className="form-input" placeholder="Enter UPI ID (example@upi)" />
                      </div>
                    )}
                    <div style={{display:'flex',gap:'10px',marginTop:'15px'}}>
                      <button className="btn-outline" style={{flex:1,padding:'13px'}} onClick={() => setPayStep(1)}>← Back</button>
                      <button className="btn-primary" style={{flex:2,padding:'13px'}} onClick={() => setPayStep(3)}>Review Order →</button>
                    </div>
                  </div>
                )}

                {payStep===3 && (
                  <div>
                    <h3 style={{marginBottom:'18px',fontSize:'16px',fontWeight:'700'}}>📋 Order Summary</h3>
                    {cart.map((item,i) => (
                      <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid #f3f4f6',fontSize:'14px'}}>
                        <span>{item.img} {item.name} × {item.qty}</span>
                        <span style={{fontWeight:'600'}}>₹{item.price*item.qty}</span>
                      </div>
                    ))}
                    <div style={{display:'flex',justifyContent:'space-between',padding:'12px 0',fontWeight:'700',fontSize:'16px',borderTop:'2px solid #e5e7eb',marginTop:'5px'}}>
                      <span>Total</span><span style={{color:'#e94560'}}>₹{cartTotal+delivery}</span>
                    </div>
                    <div style={{background:'#f0fff4',borderRadius:'8px',padding:'12px',marginBottom:'18px'}}>
                      <p style={{margin:0,color:'#166534',fontSize:'13px',fontWeight:'600'}}>✅ Payment: {payMethod.toUpperCase()}</p>
                    </div>
                    <div style={{display:'flex',gap:'10px'}}>
                      <button className="btn-outline" style={{flex:1,padding:'13px'}} onClick={() => setPayStep(2)}>← Back</button>
                      <button className="btn-primary" style={{flex:2,padding:'13px',fontSize:'15px'}} onClick={() => { setOrdered(true); setCart([]); }}>🎉 Place Order</button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── WISHLIST ── */}
      {page==='wishlist' && (
        <div className="page fade-in">
          <div className="page-container">
            <div className="page-title-row">
              <button className="back-btn" onClick={() => navTo('shop')}>← Shop</button>
              <h1 className="page-title">❤️ Wishlist ({wishlist.length})</h1>
            </div>
            {wishlist.length===0 ? (
              <div className="empty-state"><div className="empty-icon">❤️</div><div className="empty-title">Wishlist is empty!</div><div className="empty-desc">Save items you love</div><button className="btn-primary" onClick={() => navTo('shop')}>Explore Products</button></div>
            ) : (
              <div className="products-grid">
                {wishlist.map(p => (
                  <div key={p.id} className="product-card">
                    <div className="product-img">
                      <button className="wishlist-btn" onClick={() => toggleWishlist(p)}>❤️</button>
                      {p.img}
                    </div>
                    <div className="product-info">
                      <div className="product-name">{p.name}</div>
                      <div className="product-price">
                        <span className="price-new">₹{p.price}</span>
                        <button className="add-cart-btn" onClick={() => goProduct(p)}>View</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── AUTH ── */}
      {page==='auth' && (
        <div className="page fade-in auth-page">
          <div className="auth-card">
            {authTab !== 'forgot' && (
              <div className="auth-tabs">
                {['login','register'].map(t => (
                  <button key={t} className={`auth-tab ${authTab===t?'active':''}`} onClick={() => { setAuthTab(t); setAuthStep('form'); }}>{t==='login'?'Login':'Register'}</button>
                ))}
              </div>
            )}
            <div className="auth-body">

              {/* LOGIN */}
              {authTab==='login' && (
                <div>
                  <div className="auth-title">Welcome Back 👋</div>
                  <div className="auth-subtitle">Login to your FashionHub account</div>
                  <div className="form-group">
                    <input className="form-input" placeholder="Email Address" type="email" value={loginForm.email} onChange={e=>setLoginForm({...loginForm,email:e.target.value})} />
                  </div>
                  <div className="form-group">
                    <input className="form-input" placeholder="Password" type={showPass?'text':'password'} value={loginForm.password} onChange={e=>setLoginForm({...loginForm,password:e.target.value})} style={{paddingRight:'45px'}} />
                    <button className="eye-btn" onClick={() => setShowPass(!showPass)}>{showPass?'🙈':'👁️'}</button>
                  </div>
                  <div style={{textAlign:'right',marginBottom:'18px'}}>
                    <button className="forgot-link" onClick={() => { setAuthTab('forgot'); setForgotStep('email'); setOtp(['','','','','','']); }}>Forgot Password?</button>
                  </div>
                  <button className="btn-primary" style={{width:'100%',padding:'14px',fontSize:'15px'}} onClick={handleLogin}>Login →</button>
                  <div className="auth-footer">Don't have an account? <button className="auth-link" onClick={() => setAuthTab('register')}>Register</button></div>
                </div>
              )}

              {/* REGISTER */}
              {authTab==='register' && authStep==='form' && (
                <div>
                  <div className="auth-title">Create Account ✨</div>
                  <div className="auth-subtitle">Join FashionHub today</div>
                  <div className="form-group"><input className="form-input" placeholder="Full Name" value={regForm.name} onChange={e=>setRegForm({...regForm,name:e.target.value})} /></div>
                  <div className="form-group"><input className="form-input" placeholder="Email Address" type="email" value={regForm.email} onChange={e=>setRegForm({...regForm,email:e.target.value})} /></div>
                  <div className="form-group">
                    <input className="form-input" placeholder="Password (min 6 chars)" type={showPass?'text':'password'} value={regForm.password} onChange={e=>setRegForm({...regForm,password:e.target.value})} style={{paddingRight:'45px'}} />
                    <button className="eye-btn" onClick={() => setShowPass(!showPass)}>{showPass?'🙈':'👁️'}</button>
                  </div>
                  <div className="form-group"><input className="form-input" placeholder="Confirm Password" type="password" value={regForm.confirm} onChange={e=>setRegForm({...regForm,confirm:e.target.value})} /></div>
                  <p style={{fontSize:'13px',fontWeight:'600',marginBottom:'10px'}}>I want to:</p>
                  <div className="role-btns">
                    <button className={`role-btn ${regForm.role==='buyer'?'active':''}`} onClick={() => setRegForm({...regForm,role:'buyer'})}>🛍️ Buy</button>
                    <button className={`role-btn ${regForm.role==='seller'?'active':''}`} onClick={() => setRegForm({...regForm,role:'seller'})}>🏪 Sell</button>
                  </div>
                  <button className="btn-primary" style={{width:'100%',padding:'14px',fontSize:'15px'}} onClick={handleRegister}>Send OTP & Verify 📧</button>
                  <div className="auth-footer">Already have account? <button className="auth-link" onClick={() => setAuthTab('login')}>Login</button></div>
                </div>
              )}

              {/* REGISTER OTP */}
              {authTab==='register' && authStep==='otp' && (
                <div>
                  <div className="auth-title">Verify Email 📧</div>
                  <OtpInput onVerify={verifyRegOtp} />
                  <div className="auth-footer"><button className="auth-link" onClick={() => setAuthStep('form')}>← Back</button></div>
                </div>
              )}

              {/* FORGOT PASSWORD */}
              {authTab==='forgot' && forgotStep==='email' && (
                <div>
                  <div className="auth-title">Forgot Password 🔑</div>
                  <div className="auth-subtitle">Enter your email to receive OTP</div>
                  <div className="form-group"><input className="form-input" placeholder="Email Address" type="email" value={forgotEmail} onChange={e=>setForgotEmail(e.target.value)} /></div>
                  <button className="btn-primary" style={{width:'100%',padding:'14px',fontSize:'15px'}} onClick={handleForgotSend}>Send OTP 📧</button>
                  <div className="auth-footer"><button className="auth-link" onClick={() => setAuthTab('login')}>← Back to Login</button></div>
                </div>
              )}

              {authTab==='forgot' && forgotStep==='otp' && (
                <div>
                  <div className="auth-title">Enter OTP 🔢</div>
                  <OtpInput onVerify={verifyForgotOtp} />
                  <div className="auth-footer"><button className="auth-link" onClick={() => setForgotStep('email')}>← Back</button></div>
                </div>
              )}

              {authTab==='forgot' && forgotStep==='reset' && (
                <div>
                  <div className="auth-title">New Password 🔒</div>
                  <div className="auth-subtitle">Create a strong new password</div>
                  <div className="form-group">
                    <input className="form-input" placeholder="New Password" type={showPass?'text':'password'} value={newPass} onChange={e=>setNewPass(e.target.value)} style={{paddingRight:'45px'}} />
                    <button className="eye-btn" onClick={() => setShowPass(!showPass)}>{showPass?'🙈':'👁️'}</button>
                  </div>
                  <div style={{marginBottom:'18px'}}>
                    <div style={{fontSize:'12px',color:newPass.length>=6?'#22c55e':'#999',marginBottom:'4px'}}>✓ Minimum 6 characters</div>
                    <div style={{fontSize:'12px',color:/[A-Z]/.test(newPass)?'#22c55e':'#999',marginBottom:'4px'}}>✓ One uppercase letter</div>
                    <div style={{fontSize:'12px',color:/[0-9]/.test(newPass)?'#22c55e':'#999'}}>✓ One number</div>
                  </div>
                  <button className="btn-primary" style={{width:'100%',padding:'14px',fontSize:'15px'}} onClick={resetPassword}>Reset Password ✅</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── ORDER TRACKING ── */}
      {page==='track' && (
        <div className="page fade-in">
          <div className="checkout-page">
            <div className="page-title-row">
              <button className="back-btn" onClick={() => navTo('home')}>← Home</button>
              <h1 className="page-title">📦 Track Order</h1>
            </div>
            <div className="checkout-card">
              <h3 style={{marginBottom:'15px',fontSize:'16px'}}>Enter your Order ID</h3>
              <input className="form-input" placeholder="Order ID (e.g. FH123456)" value={trackingId} onChange={e=>setTrackingId(e.target.value)} style={{marginBottom:'15px'}} />
              <button className="btn-primary" style={{width:'100%',padding:'13px'}} onClick={() => { if(trackingId) showToast('📦 Tracking info loaded!','success'); else showToast('⚠️ Enter Order ID','error'); }}>Track Order</button>
              {trackingId && (
                <div style={{marginTop:'25px'}}>
                  <h3 style={{marginBottom:'20px',fontSize:'15px',color:'#666'}}>Order Status: <strong style={{color:'#1a1a2e'}}>In Transit</strong></h3>
                  <div className="tracking-steps">
                    {[['done','✅ Order Placed','Your order has been confirmed','March 14, 2026'],['done','✅ Processing','Your order is being packed','March 14, 2026'],['active','🚚 Shipped','Your order is on the way','March 15, 2026'],['pending','📦 Out for Delivery','','March 17, 2026'],['pending','🎉 Delivered','','March 18, 2026']].map(([status,title,desc,date],i,arr) => (
                      <div key={i}>
                        <div className="tracking-step">
                          <div className={`tracking-dot ${status}`}/>
                          <div>
                            <div style={{fontWeight:'600',fontSize:'14px',color:status==='active'?'#e94560':status==='done'?'#22c55e':'#999'}}>{title}</div>
                            {desc && <div style={{fontSize:'12px',color:'#666',marginTop:'2px'}}>{desc}</div>}
                            <div style={{fontSize:'11px',color:'#999',marginTop:'2px'}}>{date}</div>
                          </div>
                        </div>
                        {i < arr.length-1 && <div className={`tracking-line ${status==='done'?'done':''}`}/>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── CONTACT ── */}
      {page==='contact' && (
        <div className="page fade-in">
          <div className="checkout-page">
            <div className="page-title-row">
              <button className="back-btn" onClick={() => navTo('home')}>← Home</button>
              <h1 className="page-title">📞 Contact Us</h1>
            </div>
            <div className="checkout-card">
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'20px',marginBottom:'30px'}}>
                {[['📧','Email Us','support@fashionhub.in'],['📞','Call Us','1800-XXX-XXXX (Free)'],['💬','WhatsApp','+91 XXXXX XXXXX'],['🕐','Hours','Mon-Sat 9AM-6PM']].map(([icon,title,info]) => (
                  <div key={title} style={{textAlign:'center',padding:'20px',background:'#f8f9fa',borderRadius:'10px'}}>
                    <div style={{fontSize:'30px',marginBottom:'8px'}}>{icon}</div>
                    <div style={{fontWeight:'700',fontSize:'14px',marginBottom:'4px'}}>{title}</div>
                    <div style={{fontSize:'13px',color:'#666'}}>{info}</div>
                  </div>
                ))}
              </div>
              <h3 style={{marginBottom:'15px',fontSize:'16px'}}>Send us a message</h3>
              <input className="form-input" placeholder="Your Name" style={{marginBottom:'12px'}} />
              <input className="form-input" placeholder="Email Address" style={{marginBottom:'12px'}} />
              <input className="form-input" placeholder="Subject" style={{marginBottom:'12px'}} />
              <textarea className="form-input" placeholder="Your message..." rows={4} style={{resize:'vertical',marginBottom:'15px'}} />
              <button className="btn-primary" style={{width:'100%',padding:'13px'}} onClick={() => showToast('✅ Message sent! We will reply within 24 hours.','success')}>Send Message 📧</button>
            </div>
          </div>
        </div>
      )}

      {/* ── FAQ ── */}
      {page==='faq' && (
        <div className="page fade-in">
          <div className="page-container" style={{maxWidth:'700px'}}>
            <div className="page-title-row">
              <button className="back-btn" onClick={() => navTo('home')}>← Home</button>
              <h1 className="page-title">❓ FAQs</h1>
            </div>
            {[['How long does delivery take?','We deliver within 3-5 business days across India. Express delivery available in select cities.'],['What is your return policy?','We offer easy 7-day returns on all products. Just raise a return request from your order page.'],['Is Cash on Delivery available?','Yes! COD is available on all orders across India.'],['How do I track my order?','Go to Track Order page and enter your Order ID to see real-time status.'],['Can I sell on FashionHub?','Yes! Register as a seller and start selling. No listing fees!'],['What payment methods are accepted?','We accept UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery.']].map(([q,a],i) => (
              <div key={i} style={{background:'white',borderRadius:'12px',padding:'20px',marginBottom:'12px',boxShadow:'0 2px 10px rgba(0,0,0,0.06)'}}>
                <div style={{fontWeight:'700',fontSize:'15px',color:'#1a1a2e',marginBottom:'8px'}}>Q: {q}</div>
                <div style={{fontSize:'14px',color:'#666',lineHeight:'1.6'}}>A: {a}</div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}