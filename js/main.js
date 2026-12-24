(() => {
  // Mobile Navigation Drawer
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav-links]');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Toast helper
  let toastEl = document.getElementById('sg-toast');
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.id = 'sg-toast';
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    document.body.appendChild(toastEl);
  }
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // ---------------- MENU PAGE INTERACTIVITY ----------------
  const menuContainer = document.getElementById('menu-items');
  if (menuContainer) {
    const MENU_DATA = [
      { id: 'galouti', name: 'Tunday Style Galouti Kebab', cat: 'Kebabs', diet: 'nonveg', price: 420, spice: 'Medium', special: true, desc: 'Melt-in-mouth smoked minced lamb infused with 32 roasted Awadhi spices & saffron, served with ulte tawe ka paratha.' },
      { id: 'kakori', name: 'Nawab’s Kakori Seekh', cat: 'Kebabs', diet: 'nonveg', price: 440, spice: 'Mild', special: false, desc: 'Charcoal-grilled silken skewers brushed with saffron ghee and served with mint-walnut chutney.' },
      { id: 'paneer-tikka', name: 'Zafrani Paneer Tikka', cat: 'Kebabs', diet: 'veg', price: 340, spice: 'Medium', special: true, desc: 'Cottage cheese marinated in hung curd, Kashmiri saffron, and yellow chilli roasted in clay tandoor.' },
      { id: 'dahi-kebab', name: 'Awadhi Dahi Ke Kebab', cat: 'Kebabs', diet: 'veg', price: 310, spice: 'Mild', special: false, desc: 'Crisp golden hung-curd patties spiced with green cardamom, ginger, and toasted cashews.' },
      { id: 'mutton-biryani', name: 'Lucknowi Mutton Dum Biryani', cat: 'Biryani', diet: 'nonveg', price: 540, spice: 'Medium', special: true, desc: 'Slow-cooked in a sealed copper handi with aged basmati, kewra essence, caramelized onions & tender goat cuts.' },
      { id: 'chicken-biryani', name: 'Awadhi Murgh Dum Biryani', cat: 'Biryani', diet: 'nonveg', price: 460, spice: 'Medium', special: false, desc: 'Fragrant saffron-layered basmati rice with bone-in chicken dum-cooked with rose water & burhani raita.' },
      { id: 'subz-biryani', name: 'Subz Zafrani Handi Biryani', cat: 'Biryani', diet: 'veg', price: 380, spice: 'Mild', special: false, desc: 'Seasonal vegetables, roasted paneer cubes & saffron basmati sealed in dough-crusted earthenware.' },
      { id: 'nihari', name: 'Shahi Mutton Nihari', cat: 'Curries', diet: 'nonveg', price: 560, spice: 'Rich', special: true, desc: 'Overnight slow-simmered shank stew finished with ginger juliennes, fresh lime & bone-marrow jus.' },
      { id: 'butter-chicken', name: 'Old Delhi Smoked Murgh Makhani', cat: 'Curries', diet: 'nonveg', price: 470, spice: 'Mild', special: false, desc: 'Tandoor-charred chicken tikka folded into velvety heirloom tomato, fenugreek & white-butter gravy.' },
      { id: 'dal-bukhara', name: '24-Hour Dal Spice Garden', cat: 'Curries', diet: 'veg', price: 340, spice: 'Mild', special: true, desc: 'Whole black urad lentils simmered overnight over dying embers with fresh cream and roasted garlic.' },
      { id: 'paneer-lababdar', name: 'Paneer Lababdar Royale', cat: 'Curries', diet: 'veg', price: 360, spice: 'Medium', special: false, desc: 'Soft malai paneer cubes in roasted cashew-tomato gravy finished with crushed coriander.' },
      { id: 'sheermal', name: 'Kesar Sheermal & Garlic Naan Basket', cat: 'Breads', diet: 'veg', price: 190, spice: 'Mild', special: false, desc: 'Assorted freshly baked saffron-glazed flatbread, flaky warqi paratha & charred garlic naan.' },
      { id: 'shahi-tukda', name: 'Royal Shahi Tukda with Rabri', cat: 'Desserts', diet: 'veg', price: 240, spice: 'Sweet', special: true, desc: 'Ghee-toasted brioche soaked in cardamom-saffron syrup, crowned with thick reduced-milk rabri & pistachios.' },
      { id: 'kulfi', name: 'Matka Malai Kulfi Falooda', cat: 'Desserts', diet: 'veg', price: 210, spice: 'Sweet', special: false, desc: 'Earthen-pot slow-frozen pistachio kulfi topped with rose vermicelli and basil seeds.' },
      { id: 'thandai', name: 'Banarasi Kesar Almond Thandai', cat: 'Beverages', diet: 'veg', price: 180, spice: 'Chilled', special: false, desc: 'Stone-ground almonds, fennel, melon seeds & saffron served chilled in kulhad.' },
    ];

    let activeCat = 'All';
    let activeDiet = 'all';
    let query = '';
    const bag = new Map();

    const searchInput = document.getElementById('menu-search');
    const catButtons = document.querySelectorAll('[data-cat]');
    const dietButtons = document.querySelectorAll('[data-diet]');
    const bagListEl = document.getElementById('bag-items');
    const subEl = document.getElementById('bag-subtotal');
    const gstEl = document.getElementById('bag-gst');
    const grandEl = document.getElementById('bag-grand');
    const countEl = document.getElementById('bag-count');

    function renderBag() {
      if (!bagListEl) return;
      if (bag.size === 0) {
        bagListEl.innerHTML = '<p style="font-size:0.86rem;color:var(--ink-muted);padding:12px 0;">Your tasting list is empty. Tap <strong>+ Add</strong> on any dish to estimate your dining bill.</p>';
        subEl.textContent = '₹0';
        gstEl.textContent = '₹0';
        grandEl.textContent = '₹0';
        countEl.textContent = '0 items';
        return;
      }
      let subtotal = 0;
      let totalQty = 0;
      bagListEl.innerHTML = '';
      bag.forEach((qty, id) => {
        const dish = MENU_DATA.find((d) => d.id === id);
        if (!dish) return;
        subtotal += dish.price * qty;
        totalQty += qty;
        const row = document.createElement('div');
        row.className = 'bag-item';
        row.innerHTML = `
          <div>
            <strong style="display:block;font-size:0.85rem;">${dish.name}</strong>
            <span style="font-size:0.76rem;color:var(--ink-muted);">₹${dish.price} × ${qty} = ₹${dish.price * qty}</span>
          </div>
          <div class="qty-ctrl">
            <button type="button" data-dec="${id}" aria-label="Decrease">−</button>
            <span>${qty}</span>
            <button type="button" data-inc="${id}" aria-label="Increase">+</button>
          </div>
        `;
        bagListEl.appendChild(row);
      });
      const gst = Math.round(subtotal * 0.05);
      subEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
      gstEl.textContent = `₹${gst.toLocaleString('en-IN')}`;
      grandEl.textContent = `₹${(subtotal + gst).toLocaleString('en-IN')}`;
      countEl.textContent = `${totalQty} item${totalQty > 1 ? 's' : ''}`;
    }

    function renderMenu() {
      const filtered = MENU_DATA.filter((d) => {
        if (activeCat !== 'All' && d.cat !== activeCat) return false;
        if (activeDiet === 'veg' && d.diet !== 'veg') return false;
        if (activeDiet === 'nonveg' && d.diet !== 'nonveg') return false;
        if (activeDiet === 'special' && !d.special) return false;
        if (query && !(d.name.toLowerCase().includes(query) || d.desc.toLowerCase().includes(query) || d.cat.toLowerCase().includes(query))) return false;
        return true;
      });
      if (!filtered.length) {
        menuContainer.innerHTML = '<div class="menu-row"><p style="color:var(--ink-muted);">No dishes matched your filter. Try clearing the search or switching categories.</p></div>';
        return;
      }
      menuContainer.innerHTML = filtered.map((d) => {
        const qty = bag.get(d.id) || 0;
        const dietCls = d.diet === 'veg' ? 'diet-veg' : 'diet-nonveg';
        const dietTxt = d.diet === 'veg' ? 'Pure Veg' : 'Non-Veg';
        return `
          <article class="menu-row">
            <div>
              <div class="diet-pill ${dietCls}" style="margin-bottom:6px;">
                <span class="diet-box"></span> ${dietTxt}
                ${d.special ? '<span class="spice-tag">Chef’s Signature</span>' : ''}
                <span style="color:var(--ink-muted);font-weight:500;">· ${d.spice}</span>
              </div>
              <h3 class="menu-row-title">${d.name}</h3>
              <p class="menu-row-desc">${d.desc}</p>
            </div>
            <div class="menu-row-right">
              <span class="dish-price">₹${d.price}</span>
              <button type="button" class="btn btn-sm ${qty ? 'btn-dark' : 'btn-outline'}" data-add="${d.id}">
                ${qty ? `In List (${qty}) +` : '+ Add'}
              </button>
            </div>
          </article>
        `;
      }).join('');
    }

    menuContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add]');
      if (!btn) return;
      const id = btn.getAttribute('data-add');
      bag.set(id, (bag.get(id) || 0) + 1);
      renderBag();
      renderMenu();
      showToast('Added to tasting estimator');
    });

    bagListEl?.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-inc]');
      const dec = e.target.closest('[data-dec]');
      if (inc) {
        const id = inc.getAttribute('data-inc');
        bag.set(id, (bag.get(id) || 0) + 1);
      } else if (dec) {
        const id = dec.getAttribute('data-dec');
        const next = (bag.get(id) || 1) - 1;
        if (next <= 0) bag.delete(id); else bag.set(id, next);
      } else return;
      renderBag();
      renderMenu();
    });

    catButtons.forEach((b) => b.addEventListener('click', () => {
      catButtons.forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      activeCat = b.getAttribute('data-cat');
      renderMenu();
    }));

    dietButtons.forEach((b) => b.addEventListener('click', () => {
      dietButtons.forEach((x) => x.classList.remove('active', 'veg-active'));
      activeDiet = b.getAttribute('data-diet');
      b.classList.add(activeDiet === 'veg' ? 'veg-active' : 'active');
      renderMenu();
    }));

    searchInput?.addEventListener('input', (e) => {
      query = e.target.value.trim().toLowerCase();
      renderMenu();
    });

    document.getElementById('copy-order-btn')?.addEventListener('click', () => {
      if (bag.size === 0) { showToast('Add at least one dish first'); return; }
      const lines = ['Spice Garden — Pre-Order Tasting List:'];
      let sub = 0;
      bag.forEach((qty, id) => {
        const d = MENU_DATA.find((x) => x.id === id);
        if (d) { sub += d.price * qty; lines.push(`• ${d.name} × ${qty} — ₹${d.price * qty}`); }
      });
      const gst = Math.round(sub * 0.05);
      lines.push(`Estimated Total (incl. 5% GST): ₹${sub + gst}`);
      navigator.clipboard?.writeText(lines.join('\n')).then(() => showToast('Tasting list copied!')).catch(() => showToast('List ready to share'));
    });

    document.getElementById('clear-bag-btn')?.addEventListener('click', () => {
      bag.clear();
      renderBag();
      renderMenu();
    });

    renderBag();
    renderMenu();
  }

  // ---------------- GALLERY LIGHTBOX & FILTER ----------------
  const galleryItems = Array.from(document.querySelectorAll('[data-gallery-item]'));
  const lightbox = document.getElementById('sg-lightbox');
  if (galleryItems.length && lightbox) {
    const lbImg = document.getElementById('lb-img');
    const lbTitle = document.getElementById('lb-title');
    const lbCount = document.getElementById('lb-count');
    let visible = [...galleryItems];
    let currentIndex = 0;

    function openLightbox(idx) {
      currentIndex = (idx + visible.length) % visible.length;
      const el = visible[currentIndex];
      lbImg.src = el.querySelector('img').src;
      lbTitle.textContent = el.getAttribute('data-title') || '';
      lbCount.textContent = `${currentIndex + 1} / ${visible.length}`;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    galleryItems.forEach((el) => {
      el.addEventListener('click', () => {
        const idx = visible.indexOf(el);
        if (idx >= 0) openLightbox(idx);
      });
    });

    document.querySelectorAll('[data-gfilter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-gfilter]').forEach((x) => x.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-gfilter');
        visible = [];
        galleryItems.forEach((el) => {
          const match = filter === 'all' || el.getAttribute('data-gcat') === filter;
          el.style.display = match ? '' : 'none';
          if (match) visible.push(el);
        });
      });
    });

    document.getElementById('lb-prev')?.addEventListener('click', () => openLightbox(currentIndex - 1));
    document.getElementById('lb-next')?.addEventListener('click', () => openLightbox(currentIndex + 1));
    document.getElementById('lb-close')?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
      if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    });
  }

  // ---------------- RESERVATION PAGE ----------------
  const resForm = document.getElementById('reservation-form');
  if (resForm) {
    const dateInput = document.getElementById('res-date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
      dateInput.value = today;
    }

    let selectedZone = 'Royal Dining Hall';
    let selectedSlot = '7:30 PM';

    document.querySelectorAll('[data-zone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-zone]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedZone = btn.getAttribute('data-zone');
      });
    });
    document.querySelectorAll('[data-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-slot]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSlot = btn.getAttribute('data-slot');
      });
    });

    let lastSlip = '';
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('res-name').value.trim();
      const guests = document.getElementById('res-guests').value;
      const date = document.getElementById('res-date').value;
      const occasion = document.getElementById('res-occasion').value;
      const notes = document.getElementById('res-notes').value.trim();
      const code = 'SG-' + Math.floor(1000 + Math.random() * 9000);

      document.getElementById('pass-code').textContent = code;
      document.getElementById('pass-details').innerHTML = `
        <strong>Guest:</strong> ${name} · <strong>Party:</strong> ${guests}<br>
        <strong>When:</strong> ${date} at ${selectedSlot}<br>
        <strong>Seating:</strong> ${selectedZone} · <strong>Occasion:</strong> ${occasion}
        ${notes ? `<br><strong>Note:</strong> ${notes}` : ''}
      `;
      lastSlip = `Spice Garden Table Reservation Confirmed\nCode: ${code}\nGuest: ${name} (${guests})\nDate & Time: ${date} at ${selectedSlot}\nSeating: ${selectedZone}\nOccasion: ${occasion}\nLocation: Hazratganj Heritage Lane, Lucknow`;
      document.getElementById('confirm-pass').classList.add('show');
      showToast(`Table confirmed! Code: ${code}`);
    });

    document.getElementById('copy-pass-btn')?.addEventListener('click', () => {
      if (!lastSlip) return;
      navigator.clipboard?.writeText(lastSlip).then(() => showToast('Reservation pass copied!'));
    });
  }
})();
