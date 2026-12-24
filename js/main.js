(() => {
  const menuBtn = document.querySelector('[data-mobile-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  let statusEl = document.getElementById('sg-status');
  if (!statusEl) {
    statusEl = document.createElement('div');
    statusEl.id = 'sg-status';
    statusEl.className = 'status-bar';
    statusEl.setAttribute('role', 'status');
    document.body.appendChild(statusEl);
  }
  let statusTimer;
  function notify(msg) {
    statusEl.textContent = msg;
    statusEl.classList.add('show');
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => statusEl.classList.remove('show'), 2400);
  }

  // Menu ledger + bill estimator
  const menuEl = document.getElementById('menu-ledger');
  if (menuEl) {
    const DISHES = [
      { id: 'galouti', name: 'Galouti Kebab with Ulte Tawe Paratha', cat: 'Kebabs', diet: 'nonveg', price: 420, desc: 'Smoked minced lamb spiced with thirty-two roasted Awadhi aromatics and served warm on griddle paratha.' },
      { id: 'kakori', name: 'Kakori Seekh', cat: 'Kebabs', diet: 'nonveg', price: 440, desc: 'Charcoal-skewered fine lamb brushed with saffron clarified butter, mint and walnut chutney.' },
      { id: 'paneer-tikka', name: 'Zafrani Paneer Tikka', cat: 'Kebabs', diet: 'veg', price: 340, desc: 'Cottage cheese marinated in hung curd, Kashmiri saffron and yellow chilli from the vegetarian tandoor.' },
      { id: 'dahi-kebab', name: 'Awadhi Dahi Ke Kebab', cat: 'Kebabs', diet: 'veg', price: 310, desc: 'Pan-seared hung curd patties seasoned with green cardamom, fresh ginger and crushed cashew.' },
      { id: 'mutton-biryani', name: 'Lucknowi Mutton Dum Biryani', cat: 'Biryani', diet: 'nonveg', price: 540, desc: 'Aged basmati and tender goat sealed in a copper handi with kewra water and served with burhani raita.' },
      { id: 'murgh-biryani', name: 'Awadhi Murgh Dum Biryani', cat: 'Biryani', diet: 'nonveg', price: 460, desc: 'Bone-in chicken layered with saffron rice, caramelised onions and rose water.' },
      { id: 'subz-biryani', name: 'Subz Zafrani Handi Biryani', cat: 'Biryani', diet: 'veg', price: 380, desc: 'Seasonal vegetables and roasted paneer sealed under dough crust with fragrant long-grain rice.' },
      { id: 'nihari', name: 'Shahi Mutton Nihari', cat: 'Curries', diet: 'nonveg', price: 560, desc: 'Overnight slow-simmered shank stew finished with julienned ginger, lime and bone marrow jus.' },
      { id: 'makhani', name: 'Smoked Murgh Makhani', cat: 'Curries', diet: 'nonveg', price: 470, desc: 'Tandoor-roasted chicken tikka simmered in heirloom tomato, dried fenugreek and white butter.' },
      { id: 'dal', name: '24-Hour Black Urad Dal', cat: 'Curries', diet: 'veg', price: 340, desc: 'Whole black lentils cooked slowly over dying embers with roasted garlic and farm cream.' },
      { id: 'paneer-lababdar', name: 'Paneer Lababdar', cat: 'Curries', diet: 'veg', price: 360, desc: 'Soft cottage cheese in roasted tomato and cashew gravy finished with crushed coriander.' },
      { id: 'breads', name: 'Sheermal, Warqi Paratha & Garlic Naan', cat: 'Breads', diet: 'veg', price: 190, desc: 'Freshly baked saffron flatbread, flaky layered paratha and clay-oven garlic naan.' },
      { id: 'shahi-tukda', name: 'Shahi Tukda with Chilled Rabri', cat: 'Desserts', diet: 'veg', price: 240, desc: 'Ghee-toasted brioche steeped in saffron syrup and topped with slow-reduced milk rabri and pistachio.' },
      { id: 'kulfi', name: 'Matka Malai Kulfi', cat: 'Desserts', diet: 'veg', price: 210, desc: 'Earthen-pot pistachio kulfi served with rose vermicelli and soaked basil seeds.' },
      { id: 'thandai', name: 'Kesar Almond Thandai', cat: 'Beverages', diet: 'veg', price: 180, desc: 'Stone-ground almonds, fennel, melon seeds and saffron served chilled in clay cups.' },
    ];

    let activeCat = 'All';
    let activeDiet = 'all';
    let search = '';
    const order = new Map();

    const slipEl = document.getElementById('slip-items');
    const subEl = document.getElementById('slip-sub');
    const gstEl = document.getElementById('slip-gst');
    const totalEl = document.getElementById('slip-total');

    function renderSlip() {
      if (!slipEl) return;
      if (order.size === 0) {
        slipEl.innerHTML = '<p class="meta-note">Select dishes from the menu to calculate an estimated dining bill.</p>';
        subEl.textContent = 'INR 0';
        gstEl.textContent = 'INR 0';
        totalEl.textContent = 'INR 0';
        return;
      }
      let sub = 0;
      slipEl.innerHTML = '';
      order.forEach((qty, id) => {
        const d = DISHES.find((x) => x.id === id);
        if (!d) return;
        sub += d.price * qty;
        const row = document.createElement('div');
        row.className = 'slip-row';
        row.innerHTML = `
          <div>
            <strong>${d.name}</strong>
            <div class="meta-note mono">INR ${d.price} x ${qty}</div>
          </div>
          <div class="qty-box">
            <button type="button" data-dec="${id}" aria-label="Decrease quantity">-</button>
            <span>${qty}</span>
            <button type="button" data-inc="${id}" aria-label="Increase quantity">+</button>
          </div>
        `;
        slipEl.appendChild(row);
      });
      const gst = Math.round(sub * 0.05);
      subEl.textContent = `INR ${sub.toLocaleString('en-IN')}`;
      gstEl.textContent = `INR ${gst.toLocaleString('en-IN')}`;
      totalEl.textContent = `INR ${(sub + gst).toLocaleString('en-IN')}`;
    }

    function renderMenu() {
      const list = DISHES.filter((d) => {
        if (activeCat !== 'All' && d.cat !== activeCat) return false;
        if (activeDiet !== 'all' && d.diet !== activeDiet) return false;
        if (search && !(d.name.toLowerCase().includes(search) || d.desc.toLowerCase().includes(search))) return false;
        return true;
      });
      if (!list.length) {
        menuEl.innerHTML = '<li class="ledger-row"><p class="meta-note">No dishes matched your filter.</p></li>';
        return;
      }
      menuEl.innerHTML = list.map((d) => {
        const qty = order.get(d.id) || 0;
        const cls = d.diet === 'veg' ? 'is-veg' : 'is-nonveg';
        const label = d.diet === 'veg' ? 'Vegetarian' : 'Non-vegetarian';
        return `
          <li class="ledger-row">
            <div>
              <div class="ledger-name">
                <span class="diet-mark ${cls}" title="${label}" aria-label="${label}"></span>${d.name}
              </div>
              <p class="ledger-desc">${d.desc}</p>
            </div>
            <div style="text-align:right;display:grid;gap:8px;justify-items:end;">
              <span class="ledger-price">INR ${d.price}</span>
              <button type="button" class="btn btn-sm ${qty ? 'btn-forest' : 'btn-line'}" data-add="${d.id}">
                ${qty ? `Added (${qty})` : 'Add to slip'}
              </button>
            </div>
          </li>
        `;
      }).join('');
    }

    menuEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add]');
      if (!btn) return;
      const id = btn.getAttribute('data-add');
      order.set(id, (order.get(id) || 0) + 1);
      renderSlip();
      renderMenu();
    });

    slipEl?.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-inc]');
      const dec = e.target.closest('[data-dec]');
      if (inc) {
        const id = inc.getAttribute('data-inc');
        order.set(id, (order.get(id) || 0) + 1);
      } else if (dec) {
        const id = dec.getAttribute('data-dec');
        const next = (order.get(id) || 1) - 1;
        if (next <= 0) order.delete(id); else order.set(id, next);
      } else return;
      renderSlip();
      renderMenu();
    });

    document.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-cat]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      activeCat = b.getAttribute('data-cat');
      renderMenu();
    }));

    document.querySelectorAll('[data-diet]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-diet]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      activeDiet = b.getAttribute('data-diet');
      renderMenu();
    }));

    document.getElementById('menu-search')?.addEventListener('input', (e) => {
      search = e.target.value.trim().toLowerCase();
      renderMenu();
    });

    document.getElementById('copy-slip')?.addEventListener('click', () => {
      if (!order.size) { notify('Add at least one dish first.'); return; }
      const lines = ['Spice Garden Dining Estimate'];
      let sub = 0;
      order.forEach((qty, id) => {
        const d = DISHES.find((x) => x.id === id);
        if (d) { sub += d.price * qty; lines.push(`${d.name} x ${qty} = INR ${d.price * qty}`); }
      });
      const gst = Math.round(sub * 0.05);
      lines.push(`Total with 5% GST: INR ${sub + gst}`);
      navigator.clipboard?.writeText(lines.join('\n')).then(() => notify('Dining slip copied to clipboard.'));
    });

    document.getElementById('clear-slip')?.addEventListener('click', () => {
      order.clear();
      renderSlip();
      renderMenu();
    });

    renderSlip();
    renderMenu();
  }

  // Gallery filter + keyboard lightbox
  const cards = Array.from(document.querySelectorAll('[data-photo]'));
  const lb = document.getElementById('sg-lightbox');
  if (cards.length && lb) {
    const lbImg = document.getElementById('lb-img');
    const lbTitle = document.getElementById('lb-title');
    const lbMeta = document.getElementById('lb-meta');
    let visible = [...cards];
    let idx = 0;

    function show(n) {
      idx = (n + visible.length) % visible.length;
      const el = visible[idx];
      lbImg.src = el.querySelector('img').src;
      lbImg.alt = el.querySelector('img').alt;
      lbTitle.textContent = el.getAttribute('data-title') || '';
      lbMeta.textContent = `${idx + 1} of ${visible.length}`;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function hide() {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    }

    cards.forEach((c) => c.addEventListener('click', () => {
      const i = visible.indexOf(c);
      if (i >= 0) show(i);
    }));

    document.querySelectorAll('[data-gcat]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-gcat]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      const cat = b.getAttribute('data-gcat');
      visible = [];
      cards.forEach((c) => {
        const match = cat === 'all' || c.getAttribute('data-cat') === cat;
        c.style.display = match ? '' : 'none';
        if (match) visible.push(c);
      });
    }));

    document.getElementById('lb-prev')?.addEventListener('click', () => show(idx - 1));
    document.getElementById('lb-next')?.addEventListener('click', () => show(idx + 1));
    document.getElementById('lb-close')?.addEventListener('click', hide);
    lb.addEventListener('click', (e) => { if (e.target === lb) hide(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') hide();
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    });
  }

  // Table reservation
  const form = document.getElementById('res-form');
  if (form) {
    const dateInput = document.getElementById('res-date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
      dateInput.value = today;
    }
    let room = 'Main Dining Hall';
    let slot = '19:30';
    let slipText = '';

    document.querySelectorAll('[data-room]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-room]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      room = b.getAttribute('data-room');
    }));
    document.querySelectorAll('[data-slot]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-slot]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      slot = b.getAttribute('data-slot');
    }));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('res-name').value.trim();
      const guests = document.getElementById('res-guests').value;
      const date = document.getElementById('res-date').value;
      const note = document.getElementById('res-note').value.trim();
      const ref = 'SG-' + Math.floor(1000 + Math.random() * 9000);

      document.getElementById('receipt-ref').textContent = ref;
      document.getElementById('receipt-body').innerHTML = `
        <strong>Guest:</strong> ${name} (${guests})<br>
        <strong>Date and Time:</strong> ${date}, ${slot}<br>
        <strong>Room:</strong> ${room}
        ${note ? `<br><strong>Dietary or Table Note:</strong> ${note}` : ''}
      `;
      slipText = `Spice Garden Table Reservation\nReference: ${ref}\nGuest: ${name} (${guests})\nDate: ${date} at ${slot}\nRoom: ${room}\n14 Heritage Courtyard, Hazratganj, Lucknow`;
      document.getElementById('res-receipt').classList.add('show');
      notify(`Reservation ${ref} recorded.`);
    });

    document.getElementById('copy-receipt')?.addEventListener('click', () => {
      if (slipText) navigator.clipboard?.writeText(slipText).then(() => notify('Reservation details copied.'));
    });
  }
})();
