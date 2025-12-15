import React, { useState } from 'react';

const CMS = () => {
  // --- STATE FOR BANNERS ---
  const [banners, setBanners] = useState([
    { id: 1, title: 'Hero Banner Main', image: 'banner1.jpg', active: true },
    { id: 2, title: 'Summer Sale Popup', image: 'offer.jpg', active: false },
  ]);

  // --- STATE FOR PAGES & POLICIES (NEW) ---
  const [pages, setPages] = useState({
    about: "Preethi Garments was founded in 2009 with a mission to provide high-quality sublimation sportswear...",
    privacy: "We value your privacy. This policy outlines how we collect, use, and protect your personal information...",
    contact: "60, Maruthu Nagar, Rajapalayam - 626117. \nPhone: 9600348845"
  });

  // --- MODAL STATE ---
  const [editingSection, setEditingSection] = useState(null); // 'about', 'privacy', or 'contact'
  const [tempContent, setTempContent] = useState("");

  // --- BANNER HANDLERS ---
  const toggleBanner = (id) => {
    setBanners(banners.map(b => b.id === id ? { ...b, active: !b.active } : b));
  };

  const handleAddBanner = () => {
    const title = prompt("Enter Banner Title (e.g., Winter Collection):");
    if(title) {
        setBanners([...banners, { id: Date.now(), title, image: 'new-banner.jpg', active: true }]);
    }
  };

  const handleDeleteBanner = (id) => {
      if(window.confirm("Remove this banner?")) {
          setBanners(banners.filter(b => b.id !== id));
      }
  };

  // --- PAGE EDIT HANDLERS (NEW) ---
  const openEditModal = (section) => {
    setEditingSection(section);
    setTempContent(pages[section]); // Load current text into modal
  };

  const handleSaveContent = (e) => {
    e.preventDefault();
    setPages({
      ...pages,
      [editingSection]: tempContent // Update specific section
    });
    setEditingSection(null); // Close modal
    alert("Content updated successfully!");
  };

  // Helper to get a readable title for the modal
  const getModalTitle = (section) => {
    switch(section) {
      case 'about': return 'Edit "About Us" Content';
      case 'privacy': return 'Edit "Privacy Policy"';
      case 'contact': return 'Update Contact Information';
      default: return 'Edit Content';
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Content Management (CMS)</h2>
      
      {/* --- BANNER SECTION --- */}
      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h3>Homepage Banners</h3>
        <div style={{ marginTop: '15px' }}>
            {banners.map(banner => (
                <div key={banner.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', border: '1px solid #eee', marginBottom: '10px', borderRadius: '4px', background: banner.active ? 'white' : '#f9f9f9' }}>
                    <div>
                        <strong>{banner.title}</strong>
                        <p style={{ fontSize: '0.8rem', color: '#888' }}>{banner.image}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ color: banner.active ? 'green' : 'gray', fontSize: '0.8rem', fontWeight: 'bold' }}>
                            {banner.active ? 'ACTIVE' : 'INACTIVE'}
                        </span>
                        <button onClick={() => toggleBanner(banner.id)} className="btn" style={{ fontSize: '0.8rem', padding: '5px 10px' }}>
                            {banner.active ? 'Disable' : 'Enable'}
                        </button>
                        <button onClick={() => handleDeleteBanner(banner.id)} style={{ border: 'none', background: 'transparent', color: 'red', cursor: 'pointer', marginLeft: '10px' }}>
                            <i className="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            ))}
            <button className="btn" onClick={handleAddBanner} style={{ background: '#333', color: 'white', marginTop: '10px' }}>+ Upload New Banner</button>
        </div>
      </div>

      {/* --- PAGES & POLICIES SECTION (UPDATED) --- */}
      <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
        <h3>Pages & Policies</h3>
        <p style={{fontSize: '0.9rem', color:'#666', marginBottom:'10px'}}>Quick links to edit static content.</p>
        
        <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
            <li style={{marginBottom:'10px'}}>
              <button 
                onClick={() => openEditModal('about')}
                style={{ background: 'none', border: 'none', color: '#1565c0', textDecoration: 'none', cursor: 'pointer', fontSize: '1rem', padding: 0 }}
              >
                Edit "About Us" Content
              </button>
            </li>
            <li style={{marginBottom:'10px'}}>
              <button 
                onClick={() => openEditModal('privacy')}
                style={{ background: 'none', border: 'none', color: '#1565c0', textDecoration: 'none', cursor: 'pointer', fontSize: '1rem', padding: 0 }}
              >
                Edit "Privacy Policy" Text
              </button>
            </li>
            <li style={{marginBottom:'10px'}}>
              <button 
                onClick={() => openEditModal('contact')}
                style={{ background: 'none', border: 'none', color: '#1565c0', textDecoration: 'none', cursor: 'pointer', fontSize: '1rem', padding: 0 }}
              >
                Update Contact Information
              </button>
            </li>
        </ul>
      </div>

      {/* --- EDIT CONTENT MODAL --- */}
      {editingSection && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '8px', width: '600px', maxWidth: '90%' }}>
            <h3 style={{ marginBottom: '15px' }}>{getModalTitle(editingSection)}</h3>
            
            <form onSubmit={handleSaveContent}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '0.9rem' }}>Content</label>
                <textarea
                  rows="10"
                  value={tempContent}
                  onChange={(e) => setTempContent(e.target.value)}
                  style={{ 
                    width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px',
                    fontFamily: 'monospace', fontSize: '0.9rem', lineHeight: '1.5'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setEditingSection(null)} className="btn" style={{ background: '#ccc', border: 'none' }}>Cancel</button>
                <button type="submit" className="btn" style={{ background: 'orangered', color: 'white', border: 'none' }}>Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default CMS;