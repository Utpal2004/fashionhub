import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'Blue Denim Jacket', price: 999, img: '🧥', seller: 'FashionStore', category: 'men', rating: 4.5, reviews: 128, sizes: ['S','M','L','XL'], colors: ['Blue','Black'] },
  { id: 2, name: 'Red Floral Dress', price: 1299, img: '👗', seller: 'TrendyShop', category: 'women', rating: 4.8, reviews: 256, sizes: ['XS','S','M','L'], colors: ['Red','Pink'] },
  { id: 3, name: 'White Sneakers', price: 799, img: '👟', seller: 'ShoeWorld', category: 'men', rating: 4.3, reviews: 89, sizes: ['6','7','8','9','10'], colors: ['White','Grey'] },
  { id: 4, name: 'Black T-Shirt', price: 399, img: '👕', seller: 'BasicWear', category: 'men', rating: 4.1, reviews: 312, sizes: ['S','M','L','XL','XXL'], colors: ['Black','White','Navy'] },
  { id: 5, name: 'Leather Handbag', price: 1599, img: '👜', seller: 'LuxuryBags', category: 'accessories', rating: 4.9, reviews: 67, sizes: ['One Size'], colors: ['Brown','Black'] },
  { id: 6, name: 'Slim Fit Jeans', price: 899, img: '👖', seller: 'DenimCo', category: 'men', rating: 4.4, reviews: 198, sizes: ['28','30','32','34','36'], colors: ['Blue','Black','Grey'] },
  { id: 7, name: 'Floral Kurti', price: 649, img: '👘', seller: 'EthnicWear', category: 'women', rating: 4.6, reviews: 445, sizes: ['S','M','L','XL'], colors: ['Yellow','Pink','Green'] },
  { id: 8, name: 'Kids Cartoon Tee', price: 299, img: '🎽', seller: 'KidsFashion', category: 'kids', rating: 4.7, reviews: 223, sizes: ['2Y','4Y','6Y','8Y'], colors: ['Red','Blue','Yellow'] },
  { id: 9, name: 'Gold Necklace', price: 2499, img: '📿', seller: 'JewelHub', category: 'accessories', rating: 4.8, reviews: 156, sizes: ['One Size'], colors: ['Gold','Silver'] },
  { id: 10, name: 'Winter Hoodie', price: 1199, img: '🧣', seller: 'WinterWear', category: 'women', rating: 4.5, reviews: 334, sizes: ['S','M','L','XL'], colors: ['Grey','Black','Maroon'] },
  { id: 11, name: 'Sports Shorts', price: 499, img: '🩲', seller: 'ActiveGear', category: 'men', rating: 4.2, reviews: 178, sizes: ['S','M','L','XL'], colors: ['Black','Blue','Red'] },
  { id: 12, name: 'Girls Frock', price: 549, img: '👒', seller: 'KidsFashion', category: 'kids', rating: 4.6, reviews: 267, sizes: ['2Y','4Y','6Y','8Y','10Y'], colors: ['Pink','Purple','White'] },
];

const S = {
  nav: { background: '#1a1a2e', padding: '0 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '65px', position: 'sticky', top: 0, zIndex: 1000, boxShadow: '0 2px 10px rgba(0,0,0,0.3)' },
  logo: { color: '#e94560', margin: 0, fontSize: '24px', fontWeight: 'bold', cursor: 'pointer' },
  navBtn: { background: 'none', border: 'none', color: '#ccc', cursor: 'pointer', fontSize: '15px', padding: '8px 15px', borderRadius: '5px' },
  btn: { background: '#e94560', border: 'none', color: 'white', cursor: 'pointer', fontSize: '15px', padding: '10px 22px', borderRadius: '8px', fontWeight: 'bold' },
  input: { width: '100%', padding: '12px 15px', border: '1.5px solid #ddd', borderRadius: '8px', fontSize: '15px', boxSizing: 'border-box', outline: 'none', marginBottom: '12px' },
  card: { background: 'white', borderRadius: '12px', boxShadow: '0 2px 15px rgba(0,0,0,0.08)', overflow: 'hidden', cursor: 'pointer' },
};

export default function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);
  const [category, setCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'buyer' });
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);
  const [authTab, setAuthTab] = useState('login');
  const [paymentStep, setPaymentStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [toast, setToast] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const addToCart = (product, size, color) => {
    if (!size || !color) { showToast('Please select size and color!'); return; }
    const exists = cart.find(i => i.id === product.id && i.size === size && i.color === color);
    if (exists) setCart(cart.map(i => i.id === product.id && i.size === size && i.color === color ? { ...i, qty: i.qty + 1 } : i));
    else setCart([...cart, { ...product, qty: 1, size, color }]);
    showToast('Added to cart!');
    setPage('shop');
  };

  const removeFromCart = (id, size, color) => setCart(cart.filter(i => !(i.id === id && i.size === size && i.color === color)));

  const toggleWishlist = (product) => {
    if (wishlist.find(i => i.id === product.id)) { setWishlist(wishlist.filter(i => i.id !== product.id)); showToast('Removed from wishlist'); }
    else { setWishlist([...wishlist, product]); showToast('Added to wishlist!'); }
  };

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const filteredProducts = PRODUCTS
    .filter(p => category === 'all' || p.category === category)
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => sortBy === 'price_asc' ? a.price - b.price : sortBy === 'price_desc' ? b.price - a.price : sortBy === 'rating' ? b.rating - a.rating : b.id - a.id);

  const handleLogin = () => {
    if (!loginForm.email || !loginForm.password) { showToast('Please fill all fields!'); return; }
    setUser({ name: loginForm.email.split('@')[0], email: loginForm.email });
    showToast('Login successful!'); setPage('home');
  };

  const handleRegister = () => {
    if (!registerForm.name || !registerForm.email || !registerForm.password) { showToast('Please fill all fields!'); return; }
    if (registerForm.password !== registerForm.confirm) { showToast('Passwords do not match!'); return; }
    if (registerForm.password.length < 6) { showToast('Password must be at least 6 characters!'); return; }
    setUser({ name: registerForm.name, email: registerForm.email, role: registerForm.role });
    showToast('Account created!'); setPage('home');
  };

  const Stars = ({ rating }) => <span style={{ color: '#f59e0b', fontSize: '13px' }}>{'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))} {rating}</span>;

  const goProduct = (product) => { setSelectedProduct(product); setSelectedSize(''); setSelectedColor(''); setPage('product'); };

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa', fontFamily: "'Segoe UI', sans-serif" }}>

      {toast && <div style={{ position: 'fixed', top: '80px', right: '20px', background: '#1a1a2e', color: 'white', padding: '12px 20px', borderRadius: '8px', zIndex: 9999, fontSize: '14px', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>{toast}</div>}

      {/* NAVBAR */}
      <nav style={S.nav}>
        <h1 style={S.logo} onClick={() => setPage('home')}>👗 FashionHub</h1>
        <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
          <button style={S.navBtn} onClick={() => setPage('home')}>Home</button>
          <button style={S.navBtn} onClick={() => setPage('shop')}>Shop</button>
          {user && <button style={S.navBtn} onClick={() => setPage('wishlist')}>❤️ {wishlist.length}</button>}
          <button style={{ ...S.navBtn, position: 'relative' }} onClick={() => setPage('cart')}>
            🛒 Cart {cartCount > 0 && <span style={{ position: 'absolute', top: '2px', right: '2px', background: '#e94560', color: 'white', borderRadius: '50%', width: '18px', height: '18px', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cartCount}</span>}
          </button>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: 'white', fontSize: '14px' }}>Hi, {user.name}!</span>
              <button style={S.btn} onClick={() => { setUser(null); setPage('home'); }}>Logout</button>
            </div>
          ) : <button style={S.btn} onClick={() => { setAuthTab('login'); setPage('auth'); }}>Login</button>}
        </div>
      </nav>

      {/* HOME */}
      {page === 'home' && (
        <div>
          <div style={{ background: 'linear-gradient(135deg, #1a1a2e, #0f3460)', color: 'white', padding: '80px 30px', textAlign: 'center' }}>
            <p style={{ color: '#e94560', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '10px' }}>NEW ARRIVALS 2026</p>
            <h2 style={{ fontSize: '52px', margin: '0 0 20px', fontWeight: '800' }}>Discover Your Style</h2>
            <p style={{ fontSize: '18px', opacity: 0.8, marginBottom: '35px' }}>Buy & Sell fashion from 100+ sellers</p>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button style={{ ...S.btn, padding: '14px 40px', fontSize: '17px', borderRadius: '30px' }} onClick={() => setPage('shop')}>Shop Now 🛍️</button>
              {!user && <button style={{ background: 'transparent', border: '2px solid white', color: 'white', padding: '14px 40px', fontSize: '17px', borderRadius: '30px', cursor: 'pointer' }} onClick={() => { setAuthTab('register'); setPage('auth'); }}>Become a Seller</button>}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', padding: '30px', background: 'white', flexWrap: 'wrap' }}>
            {[['500+', 'Products'], ['100+', 'Sellers'], ['50K+', 'Happy Buyers'], ['4.8★', 'Rating']].map(([num, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '28px', fontWeight: '800', color: '#e94560' }}>{num}</div>
                <div style={{ color: '#666', fontSize: '14px' }}>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ padding: '50px 30px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '32px', marginBottom: '30px' }}>Shop by Category</h2>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
              {[['👨', 'Men', 'men'], ['👩', 'Women', 'women'], ['👧', 'Kids', 'kids'], ['👜', 'Accessories', 'accessories']].map(([icon, label, cat]) => (
                <div key={cat} onClick={() => { setCategory(cat); setPage('shop'); }} style={{ background: 'white', padding: '30px 40px', borderRadius: '15px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', minWidth: '140px' }}>
                  <div style={{ fontSize: '40px', marginBottom: '10px' }}>{icon}</div>
                  <div style={{ fontWeight: '600', fontSize: '16px' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ padding: '20px 30px 50px' }}>
            <h2 style={{ fontSize: '32px', marginBottom: '30px', textAlign: 'center' }}>Featured Products</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px', maxWidth: '1200px', margin: '0 auto' }}>
              {PRODUCTS.slice(0, 8).map(p => (
                <div key={p.id} style={S.card} onClick={() => goProduct(p)}>
                  <div style={{ background: '#f8f9fa', padding: '30px', textAlign: 'center', fontSize: '60px' }}>{p.img}</div>
                  <div style={{ padding: '15px' }}>
                    <h3 style={{ margin: '0 0 5px', fontSize: '15px' }}>{p.name}</h3>
                    <p style={{ color: '#999', fontSize: '12px', margin: '0 0 8px' }}>{p.seller}</p>
                    <Stars rating={p.rating} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                      <span style={{ color: '#e94560', fontWeight: 'bold', fontSize: '18px' }}>₹{p.price}</span>
                      <button style={{ ...S.btn, padding: '7px 14px', fontSize: '13px' }} onClick={e => { e.stopPropagation(); goProduct(p); }}>View</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <footer style={{ background: '#1a1a2e', color: '#999', padding: '40px 30px', textAlign: 'center' }}>
            <h3 style={{ color: '#e94560', marginBottom: '15px' }}>👗 FashionHub</h3>
            <p>Your one-stop marketplace for fashion</p>
            <p style={{ fontSize: '13px' }}>© 2026 FashionHub. All rights reserved.</p>
          </footer>
        </div>
      )}

      {/* SHOP */}
      {page === 'shop' && (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <button onClick={() => setPage('home')} style={{ background: 'none', border: 'none', color: '#e94560', cursor: 'pointer', fontSize: '16px' }}>← Home</button>
            <h2 style={{ margin: 0, fontSize: '28px' }}>All Products</h2>
          </div>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '25px', flexWrap: 'wrap', alignItems: 'center' }}>
            <input placeholder="🔍 Search..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} style={{ ...S.input, width: '220px', marginBottom: 0 }} />
            {['all', 'men', 'women', 'kids', 'accessories'].map(cat => (
              <button key={cat} onClick={() => setCategory(cat)} style={{ padding: '8px 18px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontWeight: '500', background: category === cat ? '#e94560' : 'white', color: category === cat ? 'white' : '#333', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: '8px 15px', borderRadius: '8px', border: '1.5px solid #ddd', cursor: 'pointer' }}>
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          <p style={{ color: '#666', marginBottom: '20px' }}>{filteredProducts.length} products found</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
            {filteredProducts.map(p => (
              <div key={p.id} style={S.card}>
                <div style={{ position: 'relative' }}>
                  <div style={{ background: '#f8f9fa', padding: '30px', textAlign: 'center', fontSize: '60px' }}>{p.img}</div>
                  <button onClick={() => toggleWishlist(p)} style={{ position: 'absolute', top: '10px', right: '10px', background: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', fontSize: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                    {wishlist.find(i => i.id === p.id) ? '❤️' : '🤍'}
                  </button>
                </div>
                <div style={{ padding: '15px' }}>
                  <h3 style={{ margin: '0 0 4px', fontSize: '15px' }}>{p.name}</h3>
                  <p style={{ color: '#999', fontSize: '12px', margin: '0 0 6px' }}>by {p.seller}</p>
                  <Stars rating={p.rating} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                    <span style={{ color: '#e94560', fontWeight: 'bold', fontSize: '18px' }}>₹{p.price}</span>
                    <button style={{ ...S.btn, padding: '7px 14px', fontSize: '13px' }} onClick={() => goProduct(p)}>View</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px', color: '#999' }}>
              <div style={{ fontSize: '60px', marginBottom: '20px' }}>🔍</div>
              <h3>No products found</h3>
              <button style={S.btn} onClick={() => { setSearchQuery(''); setCategory('all'); }}>Clear Filters</button>
            </div>
          )}
        </div>
      )}

      {/* PRODUCT DETAIL */}
      {page === 'product' && selectedProduct && (
        <div style={{ maxWidth: '900px', margin: '30px auto', padding: '0 20px' }}>
          <button onClick={() => setPage('shop')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: '#e94560', marginBottom: '20px' }}>← Back to Shop</button>
          <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', background: 'white', borderRadius: '15px', padding: '30px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <div style={{ flex: '0 0 280px', background: '#f8f9fa', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '100px', height: '280px' }}>{selectedProduct.img}</div>
            <div style={{ flex: 1, minWidth: '250px' }}>
              <p style={{ color: '#999', margin: '0 0 5px' }}>by {selectedProduct.seller}</p>
              <h2 style={{ margin: '0 0 10px', fontSize: '26px' }}>{selectedProduct.name}</h2>
              <Stars rating={selectedProduct.rating} />
              <p style={{ color: '#999', fontSize: '13px' }}>{selectedProduct.reviews} reviews</p>
              <h3 style={{ color: '#e94560', fontSize: '32px', margin: '15px 0' }}>₹{selectedProduct.price}</h3>
              <div style={{ marginBottom: '20px' }}>
                <p style={{ fontWeight: '600', marginBottom: '8px' }}>Select Size:</p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {selectedProduct.sizes.map(s => <button key={s} onClick={() => setSelectedSize(s)} style={{ padding: '8px 16px', border: `2px solid ${selectedSize === s ? '#e94560' : '#ddd'}`, borderRadius: '8px', cursor: 'pointer', background: selectedSize === s ? '#e94560' : 'white', color: selectedSize === s ? 'white' : '#333', fontWeight: '500' }}>{s}</button>)}
                </div>
              </div>
              <div style={{ marginBottom: '25px' }}>
                <p style={{ fontWeight: '600', marginBottom: '8px' }}>Select Color:</p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {selectedProduct.colors.map(c => <button key={c} onClick={() => setSelectedColor(c)} style={{ padding: '8px 16px', border: `2px solid ${selectedColor === c ? '#e94560' : '#ddd'}`, borderRadius: '8px', cursor: 'pointer', background: selectedColor === c ? '#fff0f3' : 'white', color: selectedColor === c ? '#e94560' : '#333', fontWeight: '500' }}>{c}</button>)}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button style={{ ...S.btn, flex: 1, padding: '14px' }} onClick={() => addToCart(selectedProduct, selectedSize, selectedColor)}>🛒 Add to Cart</button>
                <button onClick={() => toggleWishlist(selectedProduct)} style={{ padding: '14px 20px', border: '2px solid #e94560', borderRadius: '8px', background: 'white', cursor: 'pointer', fontSize: '20px' }}>{wishlist.find(i => i.id === selectedProduct.id) ? '❤️' : '🤍'}</button>
              </div>
              <div style={{ marginTop: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '8px' }}>
                <p style={{ margin: '0 0 5px', fontSize: '13px', color: '#666' }}>✅ Free delivery on orders above ₹999</p>
                <p style={{ margin: '0 0 5px', fontSize: '13px', color: '#666' }}>🔄 Easy 7-day returns</p>
                <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>🔒 100% Secure payments</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CART */}
      {page === 'cart' && (
        <div style={{ maxWidth: '800px', margin: '30px auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
            <button onClick={() => setPage('shop')} style={{ background: 'none', border: 'none', color: '#e94560', cursor: 'pointer', fontSize: '16px' }}>← Shop</button>
            <h2 style={{ margin: 0, fontSize: '28px' }}>🛒 Cart ({cartCount})</h2>
          </div>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px', background: 'white', borderRadius: '15px' }}>
              <div style={{ fontSize: '70px', marginBottom: '20px' }}>🛒</div>
              <h3 style={{ color: '#666' }}>Your cart is empty!</h3>
              <button style={{ ...S.btn, marginTop: '15px' }} onClick={() => setPage('shop')}>Start Shopping</button>
            </div>
          ) : (
            <div>
              {cart.map((item, i) => (
                <div key={i} style={{ background: 'white', borderRadius: '12px', padding: '20px', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
                  <div style={{ fontSize: '50px' }}>{item.img}</div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: '0 0 5px' }}>{item.name}</h3>
                    <p style={{ color: '#999', margin: '0', fontSize: '13px' }}>Size: {item.size} | Color: {item.color}</p>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button onClick={() => { if (item.qty === 1) removeFromCart(item.id, item.size, item.color); else setCart(cart.map(c => c.id === item.id && c.size === item.size ? { ...c, qty: c.qty - 1 } : c)); }} style={{ width: '30px', height: '30px', border: '1px solid #ddd', borderRadius: '5px', cursor: 'pointer', background: 'white' }}>-</button>
                      <span style={{ fontWeight: 'bold' }}>{item.qty}</span>
                      <button onClick={() => setCart(cart.map(c => c.id === item.id && c.size === item.size ? { ...c, qty: c.qty + 1 } : c))} style={{ width: '30px', height: '30px', border: '1px solid #ddd', borderRadius: '5px', cursor: 'pointer', background: 'white' }}>+</button>
                    </div>
                    <p style={{ color: '#e94560', fontWeight: 'bold', marginTop: '8px' }}>₹{item.price * item.qty}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.id, item.size, item.color)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px' }}>🗑️</button>
                </div>
              ))}
              <div style={{ background: 'white', borderRadius: '12px', padding: '25px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}><span style={{ color: '#666' }}>Subtotal</span><span>₹{cartTotal}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}><span style={{ color: '#666' }}>Delivery</span><span style={{ color: '#22c55e' }}>{cartTotal > 999 ? 'FREE' : '₹50'}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', paddingTop: '10px', borderTop: '1px solid #eee' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '18px' }}>Total</span>
                  <span style={{ fontWeight: 'bold', fontSize: '18px', color: '#e94560' }}>₹{cartTotal + (cartTotal > 999 ? 0 : 50)}</span>
                </div>
                <button style={{ ...S.btn, width: '100%', padding: '14px', fontSize: '16px' }} onClick={() => { if (!user) { showToast('Please login to checkout!'); setPage('auth'); } else { setPaymentStep(1); setOrderPlaced(false); setPage('checkout'); } }}>Proceed to Checkout →</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* CHECKOUT */}
      {page === 'checkout' && (
        <div style={{ maxWidth: '600px', margin: '30px auto', padding: '0 20px' }}>
          <h2 style={{ fontSize: '28px', marginBottom: '25px' }}>💳 Checkout</h2>
          {orderPlaced ? (
            <div style={{ background: 'white', borderRadius: '15px', padding: '50px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              <div style={{ fontSize: '70px', marginBottom: '20px' }}>🎉</div>
              <h2 style={{ color: '#22c55e' }}>Order Placed!</h2>
              <p style={{ color: '#666' }}>Delivery in 3-5 business days.</p>
              <button style={{ ...S.btn, marginTop: '20px', padding: '12px 30px' }} onClick={() => setPage('home')}>Continue Shopping</button>
            </div>
          ) : (
            <div style={{ background: 'white', borderRadius: '15px', padding: '30px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '30px' }}>
                {['Address', 'Payment', 'Confirm'].map((step, i) => (
                  <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: paymentStep >= i + 1 ? '#e94560' : '#ddd', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 'bold' }}>{i + 1}</div>
                    <span style={{ fontSize: '13px', color: paymentStep === i + 1 ? '#e94560' : '#999' }}>{step}</span>
                    {i < 2 && <span style={{ color: '#ddd' }}>—</span>}
                  </div>
                ))}
              </div>

              {paymentStep === 1 && (
                <div>
                  <h3 style={{ marginBottom: '15px' }}>Delivery Address</h3>
                  <input placeholder="Full Name" style={S.input} />
                  <input placeholder="Phone Number" style={S.input} />
                  <input placeholder="Address Line 1" style={S.input} />
                  <input placeholder="City" style={S.input} />
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <input placeholder="State" style={{ ...S.input, flex: 1 }} />
                    <input placeholder="PIN Code" style={{ ...S.input, flex: 1 }} />
                  </div>
                  <button style={{ ...S.btn, width: '100%', padding: '14px' }} onClick={() => setPaymentStep(2)}>Continue →</button>
                </div>
              )}

              {paymentStep === 2 && (
                <div>
                  <h3 style={{ marginBottom: '15px' }}>Payment Method</h3>
                  {[['card', '💳', 'Credit / Debit Card'], ['upi', '📱', 'UPI Payment'], ['netbanking', '🏦', 'Net Banking'], ['cod', '💵', 'Cash on Delivery']].map(([method, icon, label]) => (
                    <div key={method} onClick={() => setPaymentMethod(method)} style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '15px', border: `2px solid ${paymentMethod === method ? '#e94560' : '#eee'}`, borderRadius: '10px', marginBottom: '10px', cursor: 'pointer', background: paymentMethod === method ? '#fff0f3' : 'white' }}>
                      <span style={{ fontSize: '24px' }}>{icon}</span>
                      <span style={{ fontWeight: '500' }}>{label}</span>
                      {paymentMethod === method && <span style={{ marginLeft: 'auto', color: '#e94560' }}>✓</span>}
                    </div>
                  ))}
                  {paymentMethod === 'card' && (
                    <div style={{ marginTop: '15px', padding: '15px', background: '#f8f9fa', borderRadius: '10px' }}>
                      <input placeholder="Card Number" style={S.input} />
                      <div style={{ display: 'flex', gap: '10px' }}><input placeholder="MM/YY" style={{ ...S.input, flex: 1 }} /><input placeholder="CVV" type="password" style={{ ...S.input, flex: 1 }} /></div>
                      <input placeholder="Name on Card" style={S.input} />
                    </div>
                  )}
                  {paymentMethod === 'upi' && <div style={{ marginTop: '15px', padding: '15px', background: '#f8f9fa', borderRadius: '10px' }}><input placeholder="Enter UPI ID (example@upi)" style={S.input} /></div>}
                  <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    <button style={{ flex: 1, padding: '14px', border: '2px solid #ddd', borderRadius: '8px', background: 'white', cursor: 'pointer' }} onClick={() => setPaymentStep(1)}>← Back</button>
                    <button style={{ ...S.btn, flex: 2, padding: '14px' }} onClick={() => setPaymentStep(3)}>Review Order →</button>
                  </div>
                </div>
              )}

              {paymentStep === 3 && (
                <div>
                  <h3 style={{ marginBottom: '15px' }}>Order Summary</h3>
                  {cart.map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' }}>
                      <span>{item.img} {item.name} × {item.qty}</span>
                      <span style={{ fontWeight: '600' }}>₹{item.price * item.qty}</span>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 0', fontWeight: 'bold', fontSize: '18px' }}>
                    <span>Total</span><span style={{ color: '#e94560' }}>₹{cartTotal + (cartTotal > 999 ? 0 : 50)}</span>
                  </div>
                  <div style={{ background: '#f0fff4', borderRadius: '8px', padding: '12px', marginBottom: '20px' }}>
                    <p style={{ margin: 0, color: '#16a34a', fontSize: '14px' }}>✅ Payment via: {paymentMethod.toUpperCase()}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button style={{ flex: 1, padding: '14px', border: '2px solid #ddd', borderRadius: '8px', background: 'white', cursor: 'pointer' }} onClick={() => setPaymentStep(2)}>← Back</button>
                    <button style={{ ...S.btn, flex: 2, padding: '14px', fontSize: '16px' }} onClick={() => { setOrderPlaced(true); setCart([]); }}>🎉 Place Order</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* WISHLIST */}
      {page === 'wishlist' && (
        <div style={{ maxWidth: '1000px', margin: '30px auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
            <button onClick={() => setPage('shop')} style={{ background: 'none', border: 'none', color: '#e94560', cursor: 'pointer', fontSize: '16px' }}>← Shop</button>
            <h2 style={{ margin: 0, fontSize: '28px' }}>❤️ Wishlist ({wishlist.length})</h2>
          </div>
          {wishlist.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px', background: 'white', borderRadius: '15px' }}>
              <div style={{ fontSize: '70px', marginBottom: '20px' }}>❤️</div>
              <h3 style={{ color: '#666' }}>Wishlist is empty!</h3>
              <button style={{ ...S.btn, marginTop: '15px' }} onClick={() => setPage('shop')}>Explore Products</button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
              {wishlist.map(p => (
                <div key={p.id} style={S.card}>
                  <div style={{ background: '#f8f9fa', padding: '30px', textAlign: 'center', fontSize: '60px' }}>{p.img}</div>
                  <div style={{ padding: '15px' }}>
                    <h3 style={{ margin: '0 0 5px', fontSize: '15px' }}>{p.name}</h3>
                    <p style={{ color: '#e94560', fontWeight: 'bold', fontSize: '18px' }}>₹{p.price}</p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button style={{ ...S.btn, flex: 1, padding: '8px', fontSize: '13px' }} onClick={() => goProduct(p)}>View</button>
                      <button onClick={() => toggleWishlist(p)} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '8px', background: 'white', cursor: 'pointer' }}>🗑️</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* AUTH */}
      {page === 'auth' && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '85vh', background: '#f8f9fa', padding: '20px' }}>
          <div style={{ background: 'white', borderRadius: '15px', boxShadow: '0 4px 30px rgba(0,0,0,0.1)', width: '100%', maxWidth: '420px', overflow: 'hidden' }}>
            {authTab !== 'forgot' && (
              <div style={{ display: 'flex', borderBottom: '1px solid #eee' }}>
                {['login', 'register'].map(tab => (
                  <button key={tab} onClick={() => setAuthTab(tab)} style={{ flex: 1, padding: '18px', border: 'none', background: authTab === tab ? '#e94560' : 'white', color: authTab === tab ? 'white' : '#666', cursor: 'pointer', fontSize: '15px', fontWeight: '600' }}>
                    {tab === 'login' ? 'Login' : 'Register'}
                  </button>
                ))}
              </div>
            )}
            <div style={{ padding: '30px' }}>

              {authTab === 'login' && (
                <div>
                  <h2 style={{ textAlign: 'center', marginBottom: '25px', color: '#1a1a2e' }}>Welcome Back 👋</h2>
                  <input placeholder="Email Address" type="email" value={loginForm.email} onChange={e => setLoginForm({ ...loginForm, email: e.target.value })} style={S.input} />
                  <div style={{ position: 'relative' }}>
                    <input placeholder="Password" type={showPassword ? 'text' : 'password'} value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} style={{ ...S.input, paddingRight: '45px' }} />
                    <button onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '12px', top: '12px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}>{showPassword ? '🙈' : '👁️'}</button>
                  </div>
                  <div style={{ textAlign: 'right', marginBottom: '15px' }}>
                    <span style={{ color: '#e94560', cursor: 'pointer', fontSize: '14px' }} onClick={() => setAuthTab('forgot')}>Forgot Password?</span>
                  </div>
                  <button style={{ ...S.btn, width: '100%', padding: '14px', fontSize: '16px' }} onClick={handleLogin}>Login</button>
                  <p style={{ textAlign: 'center', marginTop: '20px', color: '#666', fontSize: '14px' }}>Don't have an account? <span style={{ color: '#e94560', cursor: 'pointer', fontWeight: '600' }} onClick={() => setAuthTab('register')}>Register</span></p>
                </div>
              )}

              {authTab === 'register' && (
                <div>
                  <h2 style={{ textAlign: 'center', marginBottom: '25px', color: '#1a1a2e' }}>Create Account ✨</h2>
                  <input placeholder="Full Name" value={registerForm.name} onChange={e => setRegisterForm({ ...registerForm, name: e.target.value })} style={S.input} />
                  <input placeholder="Email Address" type="email" value={registerForm.email} onChange={e => setRegisterForm({ ...registerForm, email: e.target.value })} style={S.input} />
                  <div style={{ position: 'relative' }}>
                    <input placeholder="Password (min 6 chars)" type={showPassword ? 'text' : 'password'} value={registerForm.password} onChange={e => setRegisterForm({ ...registerForm, password: e.target.value })} style={{ ...S.input, paddingRight: '45px' }} />
                    <button onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '12px', top: '12px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }}>{showPassword ? '🙈' : '👁️'}</button>
                  </div>
                  <input placeholder="Confirm Password" type="password" value={registerForm.confirm} onChange={e => setRegisterForm({ ...registerForm, confirm: e.target.value })} style={S.input} />
                  <div style={{ marginBottom: '15px' }}>
                    <p style={{ fontWeight: '600', marginBottom: '8px', fontSize: '14px' }}>I want to:</p>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      {['buyer', 'seller'].map(role => (
                        <button key={role} onClick={() => setRegisterForm({ ...registerForm, role })} style={{ flex: 1, padding: '10px', border: `2px solid ${registerForm.role === role ? '#e94560' : '#ddd'}`, borderRadius: '8px', background: registerForm.role === role ? '#fff0f3' : 'white', color: registerForm.role === role ? '#e94560' : '#666', cursor: 'pointer', fontWeight: '600' }}>
                          {role === 'buyer' ? '🛍️ Buy' : '🏪 Sell'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button style={{ ...S.btn, width: '100%', padding: '14px', fontSize: '16px' }} onClick={handleRegister}>Create Account</button>
                  <p style={{ textAlign: 'center', marginTop: '20px', color: '#666', fontSize: '14px' }}>Already have an account? <span style={{ color: '#e94560', cursor: 'pointer', fontWeight: '600' }} onClick={() => setAuthTab('login')}>Login</span></p>
                </div>
              )}

              {authTab === 'forgot' && (
                <div>
                  <h2 style={{ textAlign: 'center', marginBottom: '10px', color: '#1a1a2e' }}>Forgot Password 🔑</h2>
                  {!forgotSent ? (
                    <div>
                      <p style={{ color: '#666', textAlign: 'center', marginBottom: '25px', fontSize: '14px' }}>Enter your email to receive a reset link</p>
                      <input placeholder="Email Address" type="email" value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} style={S.input} />
                      <button style={{ ...S.btn, width: '100%', padding: '14px', fontSize: '16px' }} onClick={() => { if (!forgotEmail) { showToast('Enter your email!'); return; } setForgotSent(true); }}>Send Reset Link</button>
                      <p style={{ textAlign: 'center', marginTop: '20px' }}><span style={{ color: '#e94560', cursor: 'pointer', fontSize: '14px' }} onClick={() => setAuthTab('login')}>← Back to Login</span></p>
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '60px', marginBottom: '15px' }}>📧</div>
                      <h3 style={{ color: '#22c55e' }}>Email Sent!</h3>
                      <p style={{ color: '#666', fontSize: '14px' }}>Check inbox at <strong>{forgotEmail}</strong></p>
                      <button style={{ ...S.btn, marginTop: '20px', padding: '12px 30px' }} onClick={() => { setAuthTab('login'); setForgotSent(false); setForgotEmail(''); }}>Back to Login</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}