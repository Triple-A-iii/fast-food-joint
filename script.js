import menuItems from "./menuItems.json" with { type: "json" };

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
