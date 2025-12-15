// src/pages/Home.jsx
import React, { useEffect } from 'react';
import { products } from '../data/products';

// --- Swiper Imports ---
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// --- Swiper Styles ---
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Home = () => {
  // Scroll Animation Logic
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    const hiddenElements = document.querySelectorAll('.reveal, .slide-left, .slide-right');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // --- CAROUSEL DATA ---
  const slides = [
    {
      id: 1,
      image: "/assets/gemini-banner-scaled.webp", 
    },
    {
      id: 2,
      image: "/assets/gemini-banner3-scaled.webp",
    },
    {
      id: 3,
      image: "/assets/gemini-scaled.webp",
    }
  ];

  return (
    <>
      {/* --- CAROUSEL SECTION --- */}
      <section className="hero-slider">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          navigation={true}
          pagination={{ clickable: true }}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          className="mySwiper"
          style={{ width: '100%', height: '100%' }}
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="slide-content">
                <img src={slide.image} alt={slide.title} />
                <div className="hero-text-overlay">
                  <h1>{slide.title}</h1>
                  <p>{slide.subtitle}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* --- LATEST COLLECTION (Controlled by products.js) --- */}
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">Latest Collection</h2>
          <button className="btn">View All</button>
        </div>

        <div className="products-grid">
          {products.slice(0, 4).map((product, index) => (
            <div className={`product-card reveal delay-${index}`} key={product.id}>
              {product.sale && <div className="sale-badge">Sale!</div>}
              <div className="product-img">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="stars">{'★'.repeat(product.rating)}{'☆'.repeat(5 - product.rating)}</div>
                <div className="price">
                  ₹{product.price}.00 
                  {product.originalPrice && <del>₹{product.originalPrice}</del>}
                </div>
                <div className="sizes">
                    {product.sizes.map(size => <div className="size-box" key={size}>{size}</div>)}
                </div>
                <div className="colors">{product.colors.join(' ')}</div>
                <div className="wishlist-btn"><i className="far fa-heart"></i> Add to wishlist</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- NEW ARRIVALS SECTION --- */}
      <div className="container">
        <div className="new-arrivals-layout">
            <div className="arrival-gallery slide-left">
                {/* UPDATED: Local images from public/assets folder */}
                <div className="arrival-img"><img src="/assets/arrival-1.jpg" alt="New Arrival 1" /></div>
                <div className="arrival-img"><img src="/assets/arrival-2.jpg" alt="New Arrival 2" /></div>
                <div className="arrival-img"><img src="/assets/arrival-3.jpg" alt="New Arrival 3" /></div>
            </div>
            <div className="arrival-content slide-right">
                <h2>New Arrivals</h2>
                <p>Fresh styles crafted for modern comfort and premium appeal.</p>
                <button className="btn">Shop The Collection</button>
            </div>
        </div>
      </div>

      {/* --- CUSTOMS SECTION --- */}
      <div className="container">
          <h2 className="section-title text-center reveal" style={{marginTop: '50px'}}>Customs</h2>
          <div style={{display: 'flex', gap: '20px', marginTop: '20px', height: '500px'}}>
              <div className="reveal delay-1" style={{flex: 1, overflow: 'hidden'}}>
                  {/* UPDATED: Local image */}
                  <img src="/assets/custom-1.png" style={{width:'100%', height:'100%', objectFit:'cover'}} alt="Couple Outfit"/>
              </div>
              <div className="reveal delay-2" style={{flex: 1, overflow: 'hidden'}}>
                  {/* UPDATED: Local image */}
                  <img src="/assets/custom-2.png" style={{width:'100%', height:'100%', objectFit:'cover'}} alt="Maroon Shirt"/>
              </div>
          </div>
      </div>

      {/* --- CATEGORIES SECTION --- */}
      <div className="container">
        <div className="category-grid">
            <div className="cat-item reveal">
                <div className="cat-img">
                    {/* UPDATED: Local image */}
                    <img src="/assets/category-women.png" alt="Women"/>
                </div>
                <div className="cat-title">Women</div>
            </div>
            <div className="cat-item reveal delay-1">
                <div className="cat-img">
                    {/* UPDATED: Local image */}
                    <img src="/assets/category-men.png" alt="Men"/>
                </div>
                <div className="cat-title">Men</div>
            </div>
            <div className="cat-item reveal delay-2">
                <div className="cat-img">
                    {/* UPDATED: Local image */}
                    <img src="/assets/category-boys.png" alt="Boys"/>
                </div>
                <div className="cat-title">Boys</div>
            </div>
        </div>
      </div>

      {/* --- OFFER BANNER --- */}
      {/* Added inline style for background image to use local asset */}
      <section className="offer-banner" style={{ backgroundImage: "url('/assets/offer-bg.avif')" }}>
        <div className="offer-content reveal">
            <h3>SPECIAL OFFER</h3>
            <h2>Up to 50% OFF</h2>
            <button className="btn offer-btn">SHOP NOW</button>
        </div>
      </section>

      <div className="container">
        <div className="info-text reveal">
            <h3>Your destination for premium quality sportswear and casual wear at affordable prices.</h3>
            <p>Since 2009, we've been pioneers in sublimation printing technology in South Tamil Nadu.</p>
            <h4 style={{marginTop: '20px', fontWeight: 'bold'}}>Why Choose Us?</h4>
            <p><strong>Quality Assurance:</strong> Premium fabrics and superior stitching.</p>
            <p><strong>Customization Experts:</strong> DTF printing, sublimation, and embroidery services.</p>
        </div>
      </div>

      <section className="features">
        <div className="feature-item reveal">
            <i className="fas fa-undo fa-2x"></i>
            <div><strong>60 DAYS RETURN</strong><br/><small>Return it easily.</small></div>
        </div>
        <div className="feature-item reveal delay-1">
            <i className="fas fa-truck fa-2x"></i>
            <div><strong>FREE SHIPPING</strong><br/><small>On orders over ₹1000.</small></div>
        </div>
      </section>

      <section className="newsletter reveal">
        <h3>Newsletter Sign Up</h3>
        <div style={{marginTop: '20px'}}>
            <input type="email" placeholder="Your email please"/>
            <button>SUBSCRIBE</button>
        </div>
      </section>
    </>
  );
};

export default Home;