// Front-end logic: game list, search, filter, modal, cart with localStorage
const games = [
  {id:1, title:'Elden Ring', desc:'Open-world RPG by FromSoftware. Explore the Lands Between.', genre:'RPG', price:59.99, img:'assets/images/game1.jpg', details:'Single-player epic, deep combat and exploration.'},
  {id:2, title:'Cyberpunk 2077', desc:'Open-world futuristic RPG in Night City.', genre:'Action', price:29.99, img:'assets/images/game2.jpg', details:'Story-driven RPG with driving and cyberware.'},
  {id:3, title:'Stardew Valley', desc:'Relaxing farming sim with deep systems.', genre:'Indie', price:14.99, img:'assets/images/game3.jpg', details:'Farming, relationships, crafting and exploration.'},
  {id:4, title:'Terraria', desc:'2D sandbox adventure with crafting and exploration.', genre:'Adventure', price:9.99, img:'assets/images/game4.jpg', details:'Build, fight, explore a procedurally generated world.'},
  {id:5, title:'The Witcher 3: Wild Hunt', desc:'Story-driven fantasy RPG starring Geralt of Rivia.', genre:'RPG', price:39.99, img:'assets/images/game5.jpg', details:'Open-world quests, choices, and monster contracts.'},
  {id:6, title:'Rocket League', desc:'High-powered hybrid of arcade-style soccer and vehicular mayhem.', genre:'Action', price:0.00, img:'assets/images/game6.jpg', details:'Competitive vehicular soccer with online play.'}
];

const grid = document.getElementById('gameGrid');
const searchEl = document.getElementById('search');
const genreEl = document.getElementById('genre');
const refreshBtn = document.getElementById('refresh');
const heroImg = document.getElementById('heroImg');

function renderList(list){
  grid.innerHTML = '';
  if(list.length===0){
    grid.innerHTML = '<p style="color:var(--muted)">Không tìm thấy game.</p>';
    return;
  }
  list.forEach(g=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${g.img}" alt="${g.title}" loading="lazy" />
      <div class="meta">
        <h4>${g.title}</h4>
        <p>${g.genre} • ${g.price===0? 'Free' : '$'+g.price.toFixed(2)}</p>
      </div>
      <div class="actions">
        <button class="small" data-id="${g.id}">Chi tiết</button>
        <button class="small" data-buy="${g.id}">Mua</button>
      </div>
    `;
    // click handlers
    card.querySelector('[data-id]')?.addEventListener('click', ()=> openModal(g));
    card.querySelector('[data-buy]')?.addEventListener('click', ()=> addToCart(g,1));
    grid.appendChild(card);
  });
}

// Modal logic
function openModal(g){
  document.getElementById('modalImg').src = g.img;
  document.getElementById('modalTitle').textContent = g.title;
  document.getElementById('modalDesc').textContent = g.details || g.desc;
  document.getElementById('modalGenre').textContent = g.genre;
  document.getElementById('modalPrice').textContent = g.price===0? 'Free' : '$'+g.price.toFixed(2);
  document.getElementById('qty').value = 1;
  document.getElementById('modal').classList.remove('hidden');
}

// Cart implementation using localStorage
const CART_KEY = 'sf_cart_v1';
function getCart(){ try{ return JSON.parse(localStorage.getItem(CART_KEY)) || []; }catch(e){ return []; }}
function saveCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartUI(); }
function addToCart(game, qty){
  const cart = getCart();
  const existing = cart.find(i=>i.id===game.id);
  if(existing){ existing.qty += qty; } else { cart.push({id:game.id, title:game.title, price:game.price, img:game.img, qty:qty}); }
  saveCart(cart);
  alert('Đã thêm vào giỏ: '+game.title);
}
function removeFromCart(id){
  let cart = getCart();
  cart = cart.filter(i=>i.id!==id);
  saveCart(cart);
}
function updateQty(id, qty){
  const cart = getCart();
  const it = cart.find(i=>i.id===id);
  if(it){ it.qty = qty; if(it.qty<=0) removeFromCart(id); saveCart(cart); }
}
function cartTotal(){
  const cart = getCart();
  return cart.reduce((s,i)=>s + (i.price * i.qty), 0);
}
function updateCartUI(){
  const cart = getCart();
  const container = document.getElementById('cartItems');
  container.innerHTML = '';
  if(cart.length===0){ container.innerHTML = '<p style="color:var(--muted)">Giỏ hàng trống.</p>'; }
  cart.forEach(item=>{
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img src="${item.img}" alt="${item.title}" />
      <div class="info">
        <strong>${item.title}</strong>
        <div>${item.qty} × ${item.price===0? 'Free' : '$'+item.price.toFixed(2)}</div>
        <div style="margin-top:6px">
          <button class="minus" data-id="${item.id}">-</button>
          <button class="plus" data-id="${item.id}">+</button>
          <button class="remove" data-id="${item.id}">Xóa</button>
        </div>
      </div>
    `;
    container.appendChild(el);
    el.querySelector('.minus').addEventListener('click', ()=> { updateQty(item.id, item.qty-1); });
    el.querySelector('.plus').addEventListener('click', ()=> { updateQty(item.id, item.qty+1); });
    el.querySelector('.remove').addEventListener('click', ()=> { removeFromCart(item.id); });
  });
  document.getElementById('cartTotal').textContent = cartTotal()===0? '$0.00' : '$'+cartTotal().toFixed(2);
  document.getElementById('cartCount').textContent = cart.reduce((s,i)=>s+i.qty,0);
}

// UI bindings
document.getElementById('modalClose').addEventListener('click', ()=> document.getElementById('modal').classList.add('hidden'));
document.getElementById('buyBtn').addEventListener('click', ()=> {
  const id = document.getElementById('modalTitle').textContent;
  const qty = parseInt(document.getElementById('qty').value || '1', 10);
  const g = games.find(x=>x.title===id);
  if(g) addToCart(g, qty);
  document.getElementById('modal').classList.add('hidden');
});

searchEl.addEventListener('input', ()=> applyFilters());
genreEl.addEventListener('change', ()=> applyFilters());
refreshBtn.addEventListener('click', ()=> { searchEl.value=''; genreEl.value=''; renderList(games); });

function applyFilters(){
  const q = searchEl.value.trim().toLowerCase();
  const g = genreEl.value;
  const filtered = games.filter(item=>{
    const matchQ = item.title.toLowerCase().includes(q) || (item.desc || '').toLowerCase().includes(q);
    const matchG = !g || item.genre === g;
    return matchQ && matchG;
  });
  renderList(filtered);
}

// Cart open/close
const cartEl = document.getElementById('cart');
document.getElementById('cartBtn').addEventListener('click', ()=> {
  cartEl.classList.toggle('hidden');
  cartEl.setAttribute('aria-hidden', cartEl.classList.contains('hidden') ? 'true' : 'false');
  updateCartUI();
});
document.getElementById('closeCart').addEventListener('click', ()=> cartEl.classList.add('hidden'));

// Checkout demo
document.getElementById('checkoutBtn').addEventListener('click', ()=> {
  document.getElementById('checkoutModal').classList.remove('hidden');
});
document.getElementById('checkoutClose').addEventListener('click', ()=> document.getElementById('checkoutModal').classList.add('hidden'));
document.getElementById('checkoutForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  // demo: clear cart and show confirmation
  localStorage.removeItem(CART_KEY);
  updateCartUI();
  document.getElementById('checkoutModal').classList.add('hidden');
  cartEl.classList.add('hidden');
  alert('Đơn hàng demo đã tạo — tích hợp payment gateway và backend để xử lý thực tế.');
});

// init
renderList(games);
updateCartUI();
