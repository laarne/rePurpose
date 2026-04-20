// ===== rePurpose — Application Logic =====

// ===== AUTH STATE =====
let currentUser = null;
let currentProfile = null;

// ===== MOCK DATA (fallback if Supabase is empty) =====
const mockProducts = [
  { id: 1, name: 'Vintage Leather Jacket', category: 'fashion', price: 2500, location: 'metro-manila', image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=400', seller: 'Mia S.', condition: 'Gently Used', is_ai_verified: true, is_policy_compliant: true, status: 'active' },
  { id: 2, name: 'Nintendo Switch Lite', category: 'electronics', price: 6800, location: 'cebu', image_url: 'https://images.unsplash.com/photo-1585854467758-e33bc8d89e5a?auto=format&fit=crop&q=80&w=400', seller: 'Alex M.', condition: 'Like New', is_ai_verified: true, is_policy_compliant: true, status: 'active' },
  { id: 3, name: 'Acoustic Guitar - Yamaha', category: 'hobbies', price: 4200, location: 'metro-manila', image_url: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=400', seller: 'Kevin P.', condition: 'Used', is_ai_verified: false, is_policy_compliant: true, status: 'active' },
  { id: 4, name: 'Wooden Coffee Table', category: 'home-living', price: 1800, location: 'pampanga', image_url: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400', seller: 'Lola B.', condition: 'Gently Used', is_ai_verified: true, is_policy_compliant: true, status: 'active' },
  { id: 5, name: 'Mechanical Keyboard (Varmilo)', category: 'electronics', price: 3500, location: 'laguna', image_url: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=400', seller: 'Gab R.', condition: 'Like New', is_ai_verified: true, is_policy_compliant: true, status: 'active' },
  { id: 6, name: 'Fujifilm X-T30 II', category: 'electronics', price: 42000, location: 'metro-manila', image_url: 'https://images.unsplash.com/photo-1516724562728-afc824a36e84?auto=format&fit=crop&q=80&w=400', seller: 'Mia S.', condition: 'Gently Used' },
  { id: 7, name: 'Canvas Tote Bag (Handmade)', category: 'fashion', price: 450, location: 'davao', image_url: 'https://images.unsplash.com/photo-1544816153-125d97f96b9f?auto=format&fit=crop&q=80&w=400', seller: 'Alex M.', condition: 'Brand New' },
  { id: 8, name: 'Retro Gaming Console', category: 'hobbies', price: 1200, location: 'pampanga', image_url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400', seller: 'Kevin P.', condition: 'Used' },
  { id: 9, name: 'Ceramic Vase Set', category: 'home-living', price: 850, location: 'metro-manila', image_url: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&q=80&w=400', seller: 'Lola B.', condition: 'Like New' },
  { id: 10, name: 'Lululemon Yoga Mat', category: 'hobbies', price: 2100, location: 'cebu', image_url: 'https://images.unsplash.com/photo-1592417817098-8fd3d9ebc4a5?auto=format&fit=crop&q=80&w=400', seller: 'Gab R.', condition: 'Used' },
  { id: 11, name: 'Noise Cancelling Headphones', category: 'electronics', price: 5400, location: 'metro-manila', image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400', seller: 'Mia S.', condition: 'Gently Used' },
  { id: 12, name: 'Dyson Airwrap (Used)', category: 'electronics', price: 18500, location: 'laguna', image_url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400', seller: 'Alex M.', condition: 'Gently Used' },
  { id: 13, name: 'Outdoor Camping Chair', category: 'home-living', price: 950, location: 'davao', image_url: 'https://images.unsplash.com/photo-1596751303335-742b50aa25cf?auto=format&fit=crop&q=80&w=400', seller: 'Kevin P.', condition: 'Used' },
  { id: 14, name: 'Silk Scarf (Vintage)', category: 'fashion', price: 650, location: 'metro-manila', image_url: 'https://images.unsplash.com/photo-1620619767323-b95a89183081?auto=format&fit=crop&q=80&w=400', seller: 'Lola B.', condition: 'Used' },
  { id: 15, name: 'Bamboo Shelf-Unit', category: 'home-living', price: 1200, location: 'cebu', image_url: 'https://images.unsplash.com/photo-1591129841117-3adfd313e34f?auto=format&fit=crop&q=80&w=400', seller: 'Gab R.', condition: 'Gently Used' },
];

// Live products loaded from Supabase (or fallback to mock)
let products = [...mockProducts];

const inventoryItems = [
  { name: 'Ergonomic Office Chair', category: 'Office Furniture', qty: 24, price: '₱4,500', status: 'active' },
  { name: 'Standing Desk — Motorized', category: 'Office Furniture', qty: 8, price: '₱12,000', status: 'active' },
  { name: 'Dell Latitude Laptop', category: 'Electronics', qty: 15, price: '₱18,500', status: 'active' },
  { name: 'Steel Filing Cabinet', category: 'Office Furniture', qty: 50, price: '₱1,200', status: 'pending' },
  { name: 'Industrial Printer', category: 'Equipment', qty: 2, price: '₱35,000', status: 'sold' },
  { name: 'Server Rack Cabinet', category: 'Equipment', qty: 4, price: '₱22,000', status: 'active' },
];

const orders = [
  { id: 'RP-20260314-001', buyer: 'SME Solutions Inc.', items: 'Office Chairs x10', total: '₱45,000', status: 'pending', date: 'Mar 14, 2026' },
  { id: 'RP-20260313-002', buyer: 'StartupHub PH', items: 'Standing Desk x4', total: '₱48,000', status: 'active', date: 'Mar 13, 2026' },
  { id: 'RP-20260312-003', buyer: 'GreenOffice Co.', items: 'Laptops x5', total: '₱92,500', status: 'active', date: 'Mar 12, 2026' },
  { id: 'RP-20260311-004', buyer: 'Juan D.', items: 'Filing Cabinet x20', total: '₱24,000', status: 'sold', date: 'Mar 11, 2026' },
  { id: 'RP-20260310-005', buyer: 'Metro Resellers', items: 'Paper Supplies x50', total: '₱40,000', status: 'sold', date: 'Mar 10, 2026' },
];

// Admin data removed

// ===== HELPERS =====


function conditionLabel(c) {
  return c; // Returns the full string (e.g. "Brand New")
}

function conditionClass(c) {
  if (!c) return 'condition-fair';
  return 'condition-' + c.toLowerCase().replace(' ', '-');
}

function reinitIcons() {
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

// Get image from either field
function getImage(p) { return p.image_url || p.image || ''; }

// ===== AUTH UI =====
function showLoginModal() {
  document.getElementById('loginModalOverlay').style.display = 'flex';
  document.getElementById('loginError').style.display = 'none';
  reinitIcons();
}

function hideLoginModal() {
  document.getElementById('loginModalOverlay').style.display = 'none';
}

async function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const errorEl = document.getElementById('loginError');

  const data = await signIn(email, password);
  if (data && data.user) {
    currentUser = data.user;
    currentProfile = await getProfile(data.user.id);

    // Auto-create profile if missing to prevent FK issues
    if (!currentProfile) {
      console.log('Profile missing, creating one for user:', data.user.id);
      await supabase.from('profiles').insert([{
        id: data.user.id,
        full_name: data.user.email.split('@')[0],
        location: 'metro-manila'
      }]);
      currentProfile = await getProfile(data.user.id);
    }

    updateAuthUI();
    hideLoginModal();
    await loadSupabaseProducts();
    renderFeatured();
  } else {
    errorEl.textContent = 'Invalid email or password. Please try again.';
    errorEl.style.display = 'block';
  }
}

async function handleSignUp(event) {
  event.preventDefault();
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;
  const errorEl = document.getElementById('signupError');

  const { data, error } = await signUp(email, password, name);
  if (error) {
    errorEl.textContent = error.message;
    errorEl.style.display = 'block';
  } else {
    alert('Verification email sent! Please check your inbox.');
    toggleAuthView('login');
  }
}

function toggleAuthView(view) {
  const loginView = document.getElementById('loginView');
  const signupView = document.getElementById('signupView');
  if (view === 'login') {
    loginView.style.display = 'block';
    signupView.style.display = 'none';
  } else {
    loginView.style.display = 'none';
    signupView.style.display = 'block';
  }
}

async function handleSignOut() {
  await signOut();
  currentUser = null;
  currentProfile = null;
  products = [...mockProducts];
  updateAuthUI();
  renderFeatured();
}

function updateAuthUI() {
  const loginBtn = document.getElementById('loginBtn');
  const userMenu = document.getElementById('userMenu');
  const userNameEl = document.getElementById('userNameDisplay');

  if (currentUser) {
    if (loginBtn) loginBtn.style.display = 'none';
    if (userMenu) userMenu.style.display = 'flex';
    if (userNameEl) userNameEl.textContent = currentProfile?.full_name || currentUser.email;
  } else {
    if (loginBtn) loginBtn.style.display = 'inline-flex';
    if (userMenu) userMenu.style.display = 'none';
  }
}

// ===== SUPABASE DATA =====
async function loadSupabaseProducts() {
  try {
    const dbProducts = await fetchProducts();
    const mappedDb = (dbProducts || []).map(p => ({
      ...p,
      image: p.image_url,
      seller: p.profiles?.full_name || 'Seller', // Use seller profile name if available
    }));

    // Combine database products with mock products
    // (Putting DB products first so they appear at the top)
    products = [...mappedDb, ...mockProducts];
    updatePendingUI();
  } catch (e) {
    console.error('Failed to load from Supabase:', e);
    products = [...mockProducts];
    updatePendingUI();
  }
}

// ===== SELL PAGE HANDLERS =====
function handleFileUpload(event) {
  const preview = document.getElementById('imagePreview');
  const files = event.target.files;
  if (!preview) return;

  for (const file of files) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const div = document.createElement('div');
      div.style.position = 'relative';
      div.innerHTML = `
        <img src="${e.target.result}" style="width:80px;height:80px;object-fit:cover;border-radius:8px;" />
        <button onclick="this.parentElement.remove()" style="position:absolute;top:-8px;right:-8px;background:#ef4444;color:white;border:none;border-radius:50%;width:20px;height:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:12px;">&times;</button>
      `;
      preview.appendChild(div);
    };
    reader.readAsDataURL(file);
  }
}

function selectDelivery(el, option) {
  const options = document.querySelectorAll('.delivery-option');
  options.forEach(opt => opt.classList.remove('selected'));
  el.classList.add('selected');
}

// ===== SELL FORM SUBMIT (Supabase) =====
async function handleSubmit(event) {
  event.preventDefault();
  if (!currentUser) {
    showLoginModal();
    return;
  }

  // Double check profile exists to prevent FK violation
  if (!currentProfile) {
    currentProfile = await getProfile(currentUser.id);
    if (!currentProfile) {
      await supabase.from('profiles').insert([{
        id: currentUser.id,
        full_name: currentUser.email.split('@')[0],
        location: 'metro-manila'
      }]);
      currentProfile = await getProfile(currentUser.id);
    }
  }

  // Get image from preview or fallback
  const preview = document.getElementById('imagePreview');
  const firstImg = preview?.querySelector('img')?.src;

  const product = {
    seller_id: currentUser.id,
    name: document.getElementById('itemName').value,
    category: document.getElementById('category').value,
    condition: document.getElementById('condition').value,
    price: parseFloat(document.getElementById('price').value),
    description: document.getElementById('description').value,
    location: document.getElementById('sellLocation').value,
    image_url: firstImg || 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=400',
    status: 'pending', // Initially pending AI verification
    is_ai_verified: false,
    is_policy_compliant: false
  };

  // Show AI Verification Progress
  document.getElementById('aiModal').style.display = 'flex';
  document.getElementById('aiScanning').style.display = 'block';
  document.getElementById('aiSuccess').style.display = 'none';

  await simulateAIVerification();

  // Update product as verified before inserting
  product.is_ai_verified = true;
  product.is_policy_compliant = true;

  const result = await insertProduct(product);
  if (result) {
    document.getElementById('aiScanning').style.display = 'none';
    document.getElementById('aiSuccess').style.display = 'block';
    document.getElementById('sellForm').reset();
    if (preview) preview.innerHTML = '';
    await loadSupabaseProducts();
    reinitIcons();
  } else {
    alert('Failed to submit listing. Please try again.');
    closeAIModal();
  }
}

async function simulateAIVerification() {
  const steps = [
    { id: 'check-img', delay: 1500 },
    { id: 'check-desc', delay: 1200 },
    { id: 'check-policy', delay: 1000 }
  ];

  for (const step of steps) {
    await new Promise(r => setTimeout(r, step.delay));
    const el = document.getElementById(step.id);
    if (el) {
      el.style.opacity = '1';
      el.style.color = 'var(--primary-600)';
      el.innerHTML = `<i data-lucide="check-circle" style="width:14px;height:14px;"></i> ${el.innerText.trim()}`;
      reinitIcons();
    }
  }
  await new Promise(r => setTimeout(r, 800));
}

function closeAIModal() {
  document.getElementById('aiModal').style.display = 'none';
  window.location.hash = '#dashboard';
}

async function handleSaveDraft(event) {
  event.preventDefault();
  if (!currentUser) {
    showLoginModal();
    return;
  }

  // Double check profile exists to prevent FK violation
  if (!currentProfile) {
    currentProfile = await getProfile(currentUser.id);
    if (!currentProfile) {
      await supabase.from('profiles').insert([{
        id: currentUser.id,
        full_name: currentUser.email.split('@')[0],
        location: 'metro-manila'
      }]);
      currentProfile = await getProfile(currentUser.id);
    }
  }

  const preview = document.getElementById('imagePreview');
  const firstImg = preview?.querySelector('img')?.src;

  const product = {
    seller_id: currentUser.id,
    name: document.getElementById('itemName').value || 'Untitled Draft',
    category: document.getElementById('category').value,
    condition: document.getElementById('condition').value,
    price: parseFloat(document.getElementById('price').value) || 0,
    description: document.getElementById('description').value,
    location: document.getElementById('sellLocation').value,
    image_url: firstImg || 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=400',
    status: 'draft',
  };

  const result = await insertProduct(product);
  if (result) {
    alert('Listing saved as draft!');
  } else {
    alert('Failed to save draft. Please try again.');
  }
}

function selectDelivery(el, type) {
  document.querySelectorAll('.delivery-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
}

function handleFileUpload(event) {
  const files = event.target.files;
  const preview = document.getElementById('imagePreview');
  if (!preview) return;

  Array.from(files).forEach(file => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = document.createElement('div');
      img.style.cssText = 'width:80px;height:80px;border-radius:8px;overflow:hidden;position:relative;';
      img.innerHTML = `<img src="${e.target.result}" style="width:100%;height:100%;object-fit:cover;"><button onclick="this.parentElement.remove()" style="position:absolute;top:2px;right:2px;background:rgba(0,0,0,.6);color:#fff;border:none;border-radius:50%;width:20px;height:20px;cursor:pointer;font-size:12px;">&times;</button>`;
      preview.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
}

// ===== ROUTER =====
function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (page === 'marketplace') renderProducts();
  if (page === 'dashboard') initDashboard();
  if (page === 'impact') initImpact();
  if (page === 'admin') initAdmin();
  if (page === 'landing') animateCounters();

  setTimeout(reinitIcons, 50);
}

function handleRoute() {
  const hash = window.location.hash.replace('#', '') || 'landing';
  navigateTo(hash);
}

window.addEventListener('hashchange', handleRoute);
window.addEventListener('load', async () => {
  // Check existing session
  const session = await getSession();
  if (session && session.user) {
    currentUser = session.user;
    currentProfile = await getProfile(session.user.id);
    await loadSupabaseProducts();
  }
  updateAuthUI();

  handleRoute();
  renderFeatured();
  initNavScroll();
  initMobileMenu();
  populateTables();
  reinitIcons();
});

// ===== NAVBAR SCROLL =====
function initNavScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') links.classList.remove('open');
  });
}

// ===== FEATURED LISTINGS (Landing) =====
function renderFeatured() {
  const grid = document.getElementById('featuredCarousel');
  if (!grid) return;
  const featured = products.slice(0, 8);
  grid.innerHTML = featured.map(p => `
    <div class="product-card" onclick="openProductModal('${p.id}')" style="flex: 0 0 280px; position:relative;">
      <div class="badge-container">
        ${p.is_ai_verified ? `<div class="badge-ai"><i data-lucide="shield-check" style="width:12px;height:12px;"></i> AI Verified</div>` : ''}
        ${p.is_policy_compliant ? `<div class="badge-policy"><i data-lucide="check" style="width:12px;height:12px;"></i> Policy OK</div>` : ''}
      </div>
      <div class="product-card-img">
        <img src="${getImage(p)}" alt="${p.name}" />
      </div>
      <div class="product-card-body">
        <h4>${p.name}</h4>
        <div class="product-meta">
          <span class="condition ${conditionClass(p.condition)}">${conditionLabel(p.condition)}</span>
          <span class="product-location"><i data-lucide="map-pin" style="width:12px;height:12px;display:inline;margin-right:4px;"></i>${p.location?.replace('-', ' ') || 'Metro Manila'}</span>
          <span class="product-seller">By ${p.seller}</span>
        </div>
      </div>
      <div class="product-card-footer">
        <span class="product-price">₱${p.price.toLocaleString()}</span>
        <button class="btn btn-sm" onclick="event.stopPropagation(); addToCart('${p.id}')">Buy Now</button>
      </div>
    </div>
  `).join('');
  reinitIcons();
}

function scrollCarousel(id, direction) {
  const el = document.getElementById(id);
  if (!el) return;
  const scrollAmount = 300;
  el.scrollBy({ left: scrollAmount * direction, behavior: 'smooth' });
}

// ===== MARKETPLACE =====
function renderProducts(filteredProducts) {
  const grid = document.getElementById('productGrid');
  const items = filteredProducts || products;
  document.getElementById('resultCount').textContent = `Showing ${items.length} listings`;

  grid.innerHTML = items.map(p => {
    return `
    <div class="product-card" style="position:relative;">
      <div class="badge-container">
        ${p.is_ai_verified ? `<div class="badge-ai"><i data-lucide="shield-check" style="width:12px;height:12px;"></i> AI Verified</div>` : ''}
        ${p.is_policy_compliant ? `<div class="badge-policy"><i data-lucide="check" style="width:12px;height:12px;"></i> Policy OK</div>` : ''}
      </div>
      ${p.status === 'pending' ? `<div style="position:absolute;top:10px;left:10px;z-index:2;"><span class="badge-status status-pending">Pending Approval</span></div>` : ''}
      <div class="product-card-img">
        <img src="${getImage(p)}" alt="${p.name}" />
      </div>
      <div class="product-card-body">
        <h4>${p.name}</h4>
        <div class="product-meta">
          <span class="condition ${conditionClass(p.condition)}">${conditionLabel(p.condition)}</span>
          <span><i data-lucide="map-pin" style="width:12px;height:12px;display:inline;margin-right:4px;"></i>${p.location?.replace('-', ' ') || 'Metro Manila'}</span>
          <span>By ${p.seller}</span>
        </div>
      </div>
      <div class="product-card-footer">
        <span class="product-price">₱${p.price.toLocaleString()}</span>
        <button class="btn btn-sm" onclick="addToCart('${p.id}')">Buy Now</button>
      </div>
    </div>`;
  }).join('');
  reinitIcons();
}

function handleSearch() {
  applyFilters();
}

function applyFilters() {
  const selectedCats = Array.from(document.querySelectorAll('.cat-filter:checked')).map(cb => cb.value);
  const selectedConds = Array.from(document.querySelectorAll('.cond-filter:checked')).map(cb => cb.value);
  const maxPrice = parseInt(document.getElementById('priceRange').value);
  const location = document.getElementById('locationFilter').value;
  const toolbarLoc = document.getElementById('toolbarLocation')?.value || 'all';
  const searchTerm = document.getElementById('marketplaceSearch')?.value.toLowerCase() || '';

  const filtered = products.filter(p => {
    const matchCat = selectedCats.length === 0 || selectedCats.includes(p.category);
    const matchCond = selectedConds.length === 0 || selectedConds.includes(p.condition);
    const matchPrice = p.price <= maxPrice;
    const matchLoc = (location === 'all' || p.location === location) &&
      (toolbarLoc === 'all' || p.location === toolbarLoc);
    const matchSearch = p.name.toLowerCase().includes(searchTerm) || p.category.toLowerCase().includes(searchTerm);
    return matchCat && matchCond && matchPrice && matchLoc && matchSearch;
  });

  const sortVal = document.getElementById('sortSelect').value;
  if (sortVal === 'price-low') filtered.sort((a, b) => a.price - b.price);
  else if (sortVal === 'price-high') filtered.sort((a, b) => b.price - a.price);
  else if (sortVal === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));
  else filtered.sort((a, b) => b.id - a.id);

  renderProducts(filtered);
  document.getElementById('resultCount').innerText = `Showing ${filtered.length} listings`;
}

document.getElementById('priceRange')?.addEventListener('input', function () {
  document.getElementById('priceValue').textContent = '₱' + parseInt(this.value).toLocaleString();
});
document.getElementById('sortSelect')?.addEventListener('change', applyFilters);

function buyItem(id) {
  const item = products.find(p => p.id === id);
  if (item) {
    alert(`Added "${item.name}" to your cart.\n\nPrice: ₱${item.price.toLocaleString()}\nSeller: ${item.sellerName}\n\nThis is a demo — no actual purchase will be made.`);
  }
}

// ===== POPULATE TABLES =====
function populateTables() {
  const invTable = document.getElementById('inventoryTable');
  if (invTable) {
    invTable.innerHTML = inventoryItems.map(i => `
      <tr>
        <td style="font-weight:600;">${i.name}</td>
        <td>${i.category}</td>
        <td>${i.qty}</td>
        <td>${i.price}</td>
        <td><span class="status-badge status-${i.status}">${i.status.charAt(0).toUpperCase() + i.status.slice(1)}</span></td>
        <td>
          <div class="action-buttons">
            <button class="action-btn" title="Edit"><i data-lucide="pencil" style="width:14px;height:14px;"></i></button>
            <button class="action-btn" title="Delete"><i data-lucide="trash-2" style="width:14px;height:14px;"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  const ordTable = document.getElementById('ordersTable');
  if (ordTable) {
    ordTable.innerHTML = orders.map(o => `
      <tr>
        <td style="font-weight:600;font-family:monospace;font-size:.82rem;">${o.id}</td>
        <td>${o.buyer}</td>
        <td>${o.items}</td>
        <td style="font-weight:600;">${o.total}</td>
        <td><span class="status-badge status-${o.status}">${o.status.charAt(0).toUpperCase() + o.status.slice(1)}</span></td>
        <td>${o.date}</td>
      </tr>
    `).join('');
  }

  const admUsersTable = document.getElementById('adminUsersTable');
  if (admUsersTable) {
    admUsersTable.innerHTML = adminUsers.map(u => `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="user-avatar" style="background:${u.color};">${u.name.charAt(0)}</div>
            <span style="font-weight:600;">${u.name}</span>
          </div>
        </td>
        <td><span class="status-badge status-active">Individual</span></td>
        <td>${u.email}</td>
        <td>${u.date}</td>
        <td><span class="status-badge status-pending">Pending</span></td>
        <td>
          <div class="action-buttons">
            <button class="action-btn approve" title="Approve"><i data-lucide="check" style="width:14px;height:14px;"></i></button>
            <button class="action-btn reject" title="Reject"><i data-lucide="x" style="width:14px;height:14px;"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  const admListTable = document.getElementById('adminListingsTable');
  if (admListTable) {
    admListTable.innerHTML = adminListings.map(l => `
      <tr>
        <td style="font-weight:600;">${l.name}</td>
        <td>${l.seller}</td>
        <td>${l.category}</td>
        <td>${l.price}</td>
        <td><span class="status-badge status-rejected">${l.reason}</span></td>
        <td>
          <div class="action-buttons">
            <button class="action-btn approve" title="Approve"><i data-lucide="check" style="width:14px;height:14px;"></i></button>
            <button class="action-btn reject" title="Remove"><i data-lucide="trash-2" style="width:14px;height:14px;"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  const admCorpTable = document.getElementById('adminCorporateTable');
  if (admCorpTable) {
    admCorpTable.innerHTML = adminCorporate.map(c => `
      <tr>
        <td style="font-weight:600;">${c.company}</td>
        <td>${c.contact}</td>
        <td>${c.industry}</td>
        <td>${c.size}</td>
        <td>${c.date}</td>
        <td>
          <div class="action-buttons">
            <button class="action-btn approve" title="Approve"><i data-lucide="check" style="width:14px;height:14px;"></i></button>
            <button class="action-btn reject" title="Reject"><i data-lucide="x" style="width:14px;height:14px;"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  reinitIcons();
}

// ===== ANIMATED COUNTERS =====
function animateCounters() {
  const counters = document.querySelectorAll('.counter, .counter-impact');
  counters.forEach(el => {
    const targetValue = parseInt(el.dataset.target);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const startTime = performance.now();

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / 2000, 1);
      if (progress < 1) {
        el.innerText = (prefix || '') + Math.floor(targetValue * progress).toLocaleString() + (suffix || '');
        el.style.color = 'var(--primary-600)';
        requestAnimationFrame(animate);
      } else {
        el.innerText = (prefix || '') + targetValue.toLocaleString() + (suffix || '');
      }
    }
    requestAnimationFrame(animate);
  });
}

// ===== DASHBOARD INIT =====
let dashboardInitialized = false;
function initDashboard() {
  if (dashboardInitialized) return;
  dashboardInitialized = true;
  drawRevenueChart();
}

function drawRevenueChart() {
  const canvas = document.getElementById('revenueChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = 280 * dpr;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = '280px';
  ctx.scale(dpr, dpr);

  const w = rect.width;
  const h = 280;
  const padding = { top: 20, right: 20, bottom: 40, left: 60 };

  const data = [32, 45, 38, 52, 48, 65, 72, 58, 84, 91, 78, 95];
  const labels = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
  const maxVal = Math.max(...data) * 1.15;
  const chartW = w - padding.left - padding.right;
  const chartH = h - padding.top - padding.bottom;

  ctx.strokeStyle = '#e7e5e4';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padding.top + (chartH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(w - padding.right, y);
    ctx.stroke();
    ctx.fillStyle = '#a8a29e';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('P' + Math.round(maxVal - (maxVal / 4) * i) + 'K', padding.left - 8, y + 4);
  }

  const gradient = ctx.createLinearGradient(0, padding.top, 0, h - padding.bottom);
  gradient.addColorStop(0, 'rgba(0, 0, 0, 0.2)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0.01)');

  ctx.beginPath();
  data.forEach((val, i) => {
    const x = padding.left + (chartW / (data.length - 1)) * i;
    const y = padding.top + chartH - (val / maxVal) * chartH;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.lineTo(padding.left + chartW, h - padding.bottom);
  ctx.lineTo(padding.left, h - padding.bottom);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.beginPath();
  data.forEach((val, i) => {
    const x = padding.left + (chartW / (data.length - 1)) * i;
    const y = padding.top + chartH - (val / maxVal) * chartH;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  data.forEach((val, i) => {
    const x = padding.left + (chartW / (data.length - 1)) * i;
    const y = padding.top + chartH - (val / maxVal) * chartH;
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fillStyle = '#000000'; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
  });

  labels.forEach((label, i) => {
    const x = padding.left + (chartW / (data.length - 1)) * i;
    ctx.fillStyle = '#a8a29e';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, h - padding.bottom + 20);
  });
}

// ===== IMPACT INIT =====
let impactInitialized = false;
function initImpact() {
  if (impactInitialized) return;
  impactInitialized = true;
  animateCounters();
  drawImpactBarChart();
  drawImpactDonutChart();
}

function drawImpactBarChart() {
  const canvas = document.getElementById('impactBarChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = (rect.width - 56) * dpr;
  canvas.height = 260 * dpr;
  canvas.style.width = (rect.width - 56) + 'px';
  canvas.style.height = '260px';
  ctx.scale(dpr, dpr);

  const w = rect.width - 56;
  const h = 260;
  const padding = { top: 20, right: 20, bottom: 40, left: 50 };

  const data = [820, 1100, 950, 1340, 1200, 1580, 1750, 1420, 1900, 2100, 1850, 2300];
  const labels = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
  const maxVal = Math.max(...data) * 1.15;
  const chartW = w - padding.left - padding.right;
  const chartH = h - padding.top - padding.bottom;
  const barW = chartW / data.length * 0.65;

  ctx.strokeStyle = '#e7e5e4';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padding.top + (chartH / 4) * i;
    ctx.beginPath(); ctx.moveTo(padding.left, y); ctx.lineTo(w - padding.right, y); ctx.stroke();
  }

  data.forEach((val, i) => {
    const x = padding.left + (chartW / data.length) * i + (chartW / data.length - barW) / 2;
    const barH = (val / maxVal) * chartH;
    const y = padding.top + chartH - barH;
    const grad = ctx.createLinearGradient(x, y, x, y + barH);
    grad.addColorStop(0, '#334155');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    const radius = 4;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + barW - radius, y);
    ctx.quadraticCurveTo(x + barW, y, x + barW, y + radius);
    ctx.lineTo(x + barW, y + barH);
    ctx.lineTo(x, y + barH);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#a8a29e';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], x + barW / 2, h - padding.bottom + 20);
  });
}

function drawImpactDonutChart() {
  const canvas = document.getElementById('impactDonutChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  canvas.width = 300 * dpr;
  canvas.height = 260 * dpr;
  canvas.style.width = '300px';
  canvas.style.height = '260px';
  ctx.scale(dpr, dpr);

  const cx = 150, cy = 120, r = 85, inner = 55;
  const data = [
    { label: 'Furniture', value: 35, color: '#000000' },
    { label: 'Electronics', value: 28, color: '#1e293b' },
    { label: 'Equipment', value: 20, color: '#334155' },
    { label: 'Inventory', value: 12, color: '#475569' },
    { label: 'Vehicles', value: 5, color: '#64748b' },
  ];
  const total = data.reduce((s, d) => s + d.value, 0);
  let start = -Math.PI / 2;
  data.forEach(d => {
    const angle = (d.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, start + angle);
    ctx.arc(cx, cy, inner, start + angle, start, true);
    ctx.closePath();
    ctx.fillStyle = d.color;
    ctx.fill();
    start += angle;
  });

  ctx.fillStyle = '#111827';
  ctx.font = 'bold 18px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('340', cx, cy - 2);
  ctx.fillStyle = '#a8a29e';
  ctx.font = '12px Inter, sans-serif';
  ctx.fillText('tons total', cx, cy + 16);

  let legendY = 220;
  data.forEach((d, i) => {
    const x = 10 + (i % 3) * 100;
    const y = legendY + Math.floor(i / 3) * 20;
    ctx.fillStyle = d.color;
    ctx.fillRect(x, y, 10, 10);
    ctx.fillStyle = '#78716c';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${d.label} (${d.value}%)`, x + 14, y + 9);
  });
}





// ===== PRODUCT MODAL =====
function openProductModal(id) {
  const p = products.find(prod => String(prod.id) === String(id));
  if (!p) return;

  const modal = document.getElementById('productModalOverlay');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <div class="modal-gallery">
      <img src="${getImage(p)}" alt="${p.name}" style="width:100%;border-radius:var(--radius-lg);box-shadow:var(--shadow-md);" />
    </div>
    <div class="modal-info">
      <div class="hero-badge" style="margin-bottom:12px;">${conditionLabel(p.condition)}</div>
      <h2 style="font-size:1.75rem;margin-bottom:8px;">${p.name}</h2>
      <p style="font-size:.9rem;color:var(--text-secondary);margin-bottom:20px;">By ${p.seller || 'Seller'} · ${p.location.replace('-', ' ')}</p>
      
      <div style="background:var(--gray-100);padding:16px;border-radius:var(--radius);margin-bottom:24px;">
        <span style="font-size:.8rem;color:var(--gray-700);font-weight:600;display:block;margin-bottom:4px;">Price</span>
        <span style="font-size:1.5rem;font-weight:800;color:var(--gray-900);">₱${p.price.toLocaleString()}</span>
      </div>
      
      <p style="margin-bottom:32px;line-height:1.6;">This pre-loved ${p.name} is in ${p.condition} condition. Verified by our community team for quality and authenticity.</p>
      
      <div style="display:flex;gap:16px;">
        <button class="btn btn-primary" onclick="addToCart('${p.id}'); closeModal();" style="flex:1;">Add to Cart</button>
        <button class="btn btn-secondary"><i data-lucide="message-circle" style="width:18px;height:18px;"></i> Chat</button>
      </div>
    </div>
  `;

  modal.classList.add('active');
  reinitIcons();
}

function closeModal() {
  document.getElementById('productModalOverlay').classList.remove('active');
}

// Modify existing render scripts to use modals
function buyItem(id) {
  openProductModal(id);
}

// Overwrite renderProducts to add click handler to cards
function renderProducts(filteredProducts) {
  const grid = document.getElementById('productGrid');
  const items = filteredProducts || products;
  document.getElementById('resultCount').textContent = `Showing ${items.length} listings`;

  grid.innerHTML = items.map(p => {
    return `
    <div class="product-card" onclick="openProductModal('${p.id}')">
      <div class="product-card-img">
        <img src="${getImage(p)}" alt="${p.name}" />
      </div>
      <div class="product-card-body">
        <h4>${p.name}</h4>
        <div class="product-meta">
          <span class="condition ${conditionClass(p.condition)}">${conditionLabel(p.condition)}</span>
          <span class="product-location"><i data-lucide="map-pin" style="width:12px;height:12px;display:inline;margin-right:4px;"></i>${p.location.replace('-', ' ')}</span>
          <span class="product-seller">By ${p.seller || 'Seller'}</span>
        </div>
      </div>
      <div class="product-card-footer">
        <span class="product-price">₱${p.price.toLocaleString()}</span>
        <button class="btn btn-sm" onclick="event.stopPropagation(); addToCart('${p.id}')">Buy Now</button>
      </div>
    </div>`;
  }).join('');
  reinitIcons();
}

// Add event listeners for cart UI
// ===== CART =====
let cartItems = [];

function addToCart(id) {
  const p = products.find(prod => String(prod.id) === String(id));
  if (!p) return;
  const existing = cartItems.find(c => String(c.id) === String(id));
  if (existing) {
    existing.qty++;
  } else {
    cartItems.push({ ...p, qty: 1 });
  }
  updateCartBadge();
  renderCart();

  // Open cart drawer automatically
  const drawer = document.getElementById('cartDrawer') || document.getElementById('cartSidebar');
  if (drawer && !drawer.classList.contains('open') && !drawer.classList.contains('active')) {
    toggleCart();
  }
}

function updateQty(id, delta) {
  const item = cartItems.find(c => String(c.id) === String(id));
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else {
      updateCartBadge();
      renderCart();
    }
  }
}

function removeFromCart(id) {
  cartItems = cartItems.filter(c => String(c.id) !== String(id));
  updateCartBadge();
  renderCart();
}

function toggleCart() {
  const drawer = document.getElementById('cartDrawer') || document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  if (!drawer) return;

  // Handle both possible class names or IDs
  const isActive = drawer.classList.contains('active') || drawer.classList.contains('open');
  if (drawer.id === 'cartDrawer') {
    drawer.classList.toggle('active', !isActive);
  } else {
    drawer.classList.toggle('open', !isActive);
  }

  if (overlay) overlay.classList.toggle('active', !isActive);
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadgeCount');
  const total = cartItems.reduce((s, c) => s + c.qty, 0);
  if (badge) {
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
  }
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  if (!container) return;

  if (cartItems.length === 0) {
    container.innerHTML = '<p style="text-align:center;padding:40px 0;color:var(--gray-400);">Your cart is empty</p>';
    if (totalEl) totalEl.textContent = '₱0';
    return;
  }

  container.innerHTML = cartItems.map(item => `
    <div style="display:flex;gap:12px;padding:14px 0;border-bottom:1px solid var(--gray-200);align-items:center;">
      <img src="${getImage(item)}" alt="${item.name}" style="width:60px;height:60px;object-fit:cover;border-radius:var(--radius-sm);" />
      <div style="flex:1;">
        <h4 style="font-size:.9rem;margin-bottom:4px;color:var(--gray-900);">${item.name}</h4>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <p style="font-weight:700;color:var(--gray-900);">₱${item.price.toLocaleString()}</p>
          <div style="display:flex;align-items:center;gap:8px;">
            <button onclick="updateQty('${item.id}', -1)" style="width:20px;height:20px;display:flex;align-items:center;justify-content:center;border-radius:4px;border:1px solid var(--gray-300);background:none;cursor:pointer;">-</button>
            <span style="font-size:.85rem;min-width:15px;text-align:center;">${item.qty}</span>
            <button onclick="updateQty('${item.id}', 1)" style="width:20px;height:20px;display:flex;align-items:center;justify-content:center;border-radius:4px;border:1px solid var(--gray-300);background:none;cursor:pointer;">+</button>
          </div>
        </div>
      </div>
      <button onclick="removeFromCart('${item.id}')" style="background:none;border:none;cursor:pointer;color:var(--gray-400);padding:4px;"><i data-lucide="trash-2" style="width:16px;height:16px;"></i></button>
    </div>
  `).join('');

  const total = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  if (totalEl) totalEl.textContent = `₱${total.toLocaleString()}`;
  reinitIcons();
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('closeCart')?.addEventListener('click', toggleCart);
  document.getElementById('cartOverlay')?.addEventListener('click', toggleCart);
  document.getElementById('closeModal')?.addEventListener('click', closeModal);
  document.getElementById('productModalOverlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'productModalOverlay') closeModal();
  });

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
  }

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }
  });
});

function filterDashboard(status) {
  // Update UI tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    const isMatch = btn.innerText.toLowerCase().includes(status);
    btn.classList.toggle('active', isMatch);
  });

  // Filter our products list 
  // For the prototype, we show items where the status matches
  const myItems = products.filter(p => (
    (p.seller_id === currentUser?.id || p.seller === 'admin' || p.seller === (currentProfile?.full_name))
  ));
  const filtered = myItems.filter(p => p.status === status);

  const invTable = document.getElementById('inventoryTable');
  if (invTable) {
    if (filtered.length === 0) {
      invTable.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--gray-400);">No ${status} listings found.</td></tr>`;
      return;
    }
    invTable.innerHTML = filtered.map(i => `
      <tr>
        <td style="font-weight:600; display:flex; align-items:center; gap:10px;">
          <img src="${getImage(i)}" style="width:32px;height:32px;border-radius:4px;object-fit:cover;">
          ${i.name}
        </td>
        <td>${i.category}</td>
        <td>1</td>
        <td>₱${(i.price || 0).toLocaleString()}</td>
        <td><span class="badge-status status-${i.status}">${i.status}</span></td>
        <td>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-sm btn-outline-primary" style="padding:4px 8px;">Edit</button>
            <button class="btn btn-sm" style="padding:4px 8px;background:#fee2e2;color:#991b1b;border:none;">Delete</button>
          </div>
        </td>
      </tr>
    `).join('');
  }
}

function updatePendingUI() {
  const myPending = products.filter(p => (
    (p.seller_id === currentUser?.id || p.seller === (currentProfile?.full_name)) &&
    p.status === 'pending'
  ));

  const badge = document.getElementById('pendingBadge');
  const topBadge = document.getElementById('topPendingBadge');
  const alertSection = document.getElementById('pendingAlertSection');

  if (badge) {
    if (myPending.length > 0) {
      badge.textContent = myPending.length;
      badge.style.display = 'inline-block';
    } else {
      badge.style.display = 'none';
    }
  }

  if (topBadge) {
    if (myPending.length > 0) {
      topBadge.textContent = myPending.length;
      topBadge.style.display = 'inline-block';
    } else {
      topBadge.style.display = 'none';
    }
  }

  if (alertSection) {
    alertSection.style.display = (myPending.length > 0) ? 'flex' : 'none';
  }
}

// Update dashboard init
function initDashboard() {
  if (!currentUser) {
    showLoginModal();
    window.location.hash = '#landing';
    return;
  }
  updatePendingUI();
  filterDashboard('active');
}

// Global Handlers attachment
window.handleLogin = handleLogin;
window.handleSignUp = handleSignUp;
window.handleSignOut = handleSignOut;
window.toggleAuthView = toggleAuthView;
window.hideLoginModal = hideLoginModal;
window.showLoginModal = showLoginModal;
window.toggleCart = toggleCart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQty = updateQty;
window.openProductModal = openProductModal;
window.closeModal = closeModal;
window.handleSubmit = handleSubmit;
window.handleSaveDraft = handleSaveDraft;
window.handleFileUpload = handleFileUpload;
window.selectDelivery = selectDelivery;
window.filterDashboard = filterDashboard;
window.closeAIModal = closeAIModal;

function setSidebarActive(element) {
  const links = document.querySelectorAll('#sidebarNav a');
  links.forEach(link => link.classList.remove('active'));
  element.classList.add('active');
}
window.setSidebarActive = setSidebarActive;
