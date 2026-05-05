// Custom cursor
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
});

// Menu data
const menuItems = [
  { name: 'Classic Smash', desc: 'Double patty, American cheese, pickles, special sauce, sesame bun.', price: '₦1,800', emoji: '🍔', cat: 'burgers' },
  { name: 'Spicy Inferno', desc: 'Jalapeño-rubbed beef, pepper jack, sriracha mayo. Not for the faint.', price: '₦2,000', emoji: '🌶️', cat: 'burgers' },
  { name: 'BBQ Smokehouse', desc: 'Smoked beef, crispy onions, BBQ glaze, cheddar, brioche bun.', price: '₦2,200', emoji: '🥩', cat: 'burgers' },
  { name: 'Crispy Chicken', desc: 'Buttermilk fried chicken, coleslaw, pickles, honey mustard.', price: '₦1,700', emoji: '🍗', cat: 'burgers' },
  { name: 'Loaded Fries', desc: 'Seasoned fries, cheese sauce, jalapeños, crispy bacon bits.', price: '₦900', emoji: '🍟', cat: 'sides' },
  { name: 'Onion Rings', desc: 'Beer-battered, golden-fried, with ranch dipping sauce.', price: '₦700', emoji: '🧅', cat: 'sides' },
  { name: 'Coleslaw', desc: 'Creamy house-made coleslaw. A perfect side to anything.', price: '₦400', emoji: '🥗', cat: 'sides' },
  { name: 'Vanilla Shake', desc: 'Thick, creamy, old-school vanilla milkshake. Big enough to share (but you won\'t).', price: '₦850', emoji: '🥤', cat: 'drinks' },
  { name: 'Choco Shake', desc: 'Rich dark chocolate milkshake. Dangerous levels of good.', price: '₦850', emoji: '🍫', cat: 'drinks' },
  { name: 'Strawberry Shake', desc: 'Real strawberry blended milkshake with whipped cream.', price: '₦850', emoji: '🍓', cat: 'drinks' },
  { name: 'Shack Combo', desc: 'Any burger + large fries + any soda. The go-to.', price: '₦2,800', emoji: '🎁', cat: 'combos' },
  { name: 'Chicken Combo', desc: 'Crispy chicken + onion rings + milkshake.', price: '₦3,100', emoji: '🍗', cat: 'combos' },
];

let activeFilter = 'all';

function renderMenu(filter) {
  const grid = document.getElementById('menuGrid');
  const items = filter === 'all' ? menuItems : menuItems.filter(i => i.cat === filter);
  grid.innerHTML = items.map(item => `
    <div class="menu-card">
      <div class="card-emoji">${item.emoji}</div>
      <div class="card-name">${item.name}</div>
      <div class="card-desc">${item.desc}</div>
      <div class="card-footer">
        <div class="card-price">${item.price}</div>
        <button class="card-btn" onclick="addToCart('${item.name}')">+</button>
      </div>
    </div>
  `).join('');
}

function filterMenu(cat, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(cat);
}

function addToCart(name) {
  const toast = document.getElementById('cartToast');
  toast.textContent = `✓ ${name} added!`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

renderMenu('all');

// Nav scroll effect
window.addEventListener('scroll', () => {
  document.querySelector('nav').style.padding = window.scrollY > 50 ? '0.8rem 5%' : '1.2rem 5%';
});