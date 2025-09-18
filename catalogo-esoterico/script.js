/* script.js - Catálogo Esotérico (vanilla JS) */
const bioText = `Mily es una guía espiritual con años de experiencia en canalización, lectura y terapias energéticas. Atiende de manera personalizada y acompaña procesos de sanación emocional y espiritual. Su práctica combina intuición, técnicas tradicionales y herramientas contemporáneas para ofrecer una experiencia completa y transformadora.`;
document.getElementById('milyBio').innerText = bioText;

// Data
const SERVICES = [
  {id:'s1', title:'Lectura Ancestral', price:80000, img:'imagenes/Servicio1.png', desc:'Lectura profunda para conectar con guías y ancestros.'},
  {id:'s2', title:'Limpieza Energética', price:60000, img:'imagenes/Servicio2.png', desc:'Ritual de limpieza para remover densidades y bloqueos.'},
  {id:'s3', title:'Terapia de Chakras', price:70000, img:'imagenes/Servicio3.png', desc:'Alineación y balance de chakras.'},
  {id:'s4', title:'Ritual de Prosperidad', price:90000, img:'imagenes/Servicio4.png', desc:'Ceremonia para abrir caminos de abundancia.'},
  {id:'s5', title:'Lectura de Pareja', price:85000, img:'imagenes/Servicio5.png', desc:'Lectura y guía para relaciones.'},
  {id:'s6', title:'Consulta Intuitiva', price:50000, img:'imagenes/Servicio6.png', desc:'Sesión breve de orientación y consejos prácticos.'}
];

const PRODUCTS = [
  {id:'p1', title:'Vela Ritual', price:25000, img:'imagenes/Producto1.png', desc:'Vela preparada para rituales.'},
  {id:'p2', title:'Kit Limpieza', price:45000, img:'imagenes/Producto2.png', desc:'Hierbas y guías para limpieza en casa.'},
  {id:'p3', title:'Aceite Esencial', price:30000, img:'imagenes/Producto3.png', desc:'Aceite concentrado para meditaciones.'},
  {id:'p4', title:'Amuleto', price:40000, img:'imagenes/Producto4.png', desc:'Amuleto protector hecho a mano.'},
  {id:'p5', title:'Tarot (hoja)', price:20000, img:'imagenes/Producto5.png', desc:'Lectura impresa con guía.'},
  {id:'p6', title:'Incienso', price:12000, img:'imagenes/Producto6.png', desc:'Incienso natural para rituales.'},
  {id:'p7', title:'Cristal', price:35000, img:'imagenes/Producto7.png', desc:'Cristal seleccionado por energía.'},
  {id:'p8', title:'Set Meditación', price:50000, img:'imagenes/Producto8.png', desc:'Alfombra y accesorios para meditar.'},
  {id:'p9', title:'Libro Esotérico', price:60000, img:'imagenes/Producto9.png', desc:'Manual práctico de rituales.'}
];

// DOM refs
const servicesGrid = document.getElementById('servicesGrid');
const productsGrid = document.getElementById('productsGrid');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const cartToggle = document.getElementById('cartToggle');
const cartDrawer = document.getElementById('cartDrawer');
const closeCart = document.getElementById('closeCart');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const cartWhatsapp = document.getElementById('cartWhatsapp');

let CART = JSON.parse(localStorage.getItem('catalogo_cart')||'[]');

// Helpers
function formatCOP(n){ return n.toLocaleString('es-CO'); }
function saveCart(){ localStorage.setItem('catalogo_cart', JSON.stringify(CART)); renderCart(); }

function renderGrid(){
  SERVICES.forEach(s=>{
    const card = document.createElement('div'); card.className='card'; card.tabIndex=0;
    card.innerHTML = `<img loading="lazy" src="${s.img}" alt="${s.title}" /><h3>${s.title}</h3><p>${formatCOP(s.price)} COP</p>`;
    card.addEventListener('click', ()=> openServiceModal(s));
    servicesGrid.appendChild(card);
  });
  PRODUCTS.forEach(p=>{
    const card = document.createElement('div'); card.className='card'; card.tabIndex=0;
    card.innerHTML = `<img loading="lazy" src="${p.img}" alt="${p.title}" /><h3>${p.title}</h3><p>${formatCOP(p.price)} COP</p>`;
    card.addEventListener('click', ()=> openProductModal(p));
    productsGrid.appendChild(card);
  });
}

function openServiceModal(s){
  modalBody.innerHTML = `
    <div class="modal-inside">
      <img src="${s.img}" alt="${s.title}" style="width:100%;max-height:360px;object-fit:cover;border-radius:8px" />
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <p><strong>Precio: ${formatCOP(s.price)} COP</strong></p>
      <div style="display:flex;gap:.5rem;margin-top:1rem">
        <button id="addCart" class="btn">Agregar al carrito</button>
        <button id="buyNow" class="btn">Comprar ahora</button>
        <button id="bookNow" class="btn btn-ghost">Agendar</button>
      </div>
    </div>
  `;
  showModal();
  document.getElementById('addCart').addEventListener('click', ()=>{
    addToCart(s, 'service');
    hideModal();
  });
  document.getElementById('buyNow').addEventListener('click', ()=> {
    addToCart(s,'service'); checkout();
  });
  document.getElementById('bookNow').addEventListener('click', ()=> {
    hideModal(); openBookingPrefill(s);
  });
}

function openProductModal(p){
  modalBody.innerHTML = `
    <div class="modal-inside">
      <img src="${p.img}" alt="${p.title}" style="width:100%;max-height:360px;object-fit:cover;border-radius:8px" />
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <p><strong>Precio: ${formatCOP(p.price)} COP</strong></p>
      <div style="display:flex;gap:.5rem;margin-top:1rem">
        <button id="addCart" class="btn">Agregar al carrito</button>
        <button id="buyNow" class="btn">Comprar ahora</button>
      </div>
    </div>
  `;
  showModal();
  document.getElementById('addCart').addEventListener('click', ()=>{
    addToCart(p,'product'); hideModal();
  });
  document.getElementById('buyNow').addEventListener('click', ()=> {
    addToCart(p,'product'); checkout();
  });
}

function showModal(){ modal.classList.add('show'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
function hideModal(){ modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }
modalClose.addEventListener('click', hideModal);
modal.querySelector('.modal-overlay').addEventListener('click', hideModal);

// Cart logic
function addToCart(item, type){
  const found = CART.find(c=>c.id===item.id);
  if(found) found.qty++;
  else CART.push({id:item.id, title:item.title, price:item.price, img:item.img, qty:1, type});
  saveCart();
  showToast('Agregado al carrito');
}
function renderCart(){
  cartItemsEl.innerHTML='';
  let total=0; let count=0;
  CART.forEach(it=>{
    total += it.price*it.qty;
    count += it.qty;
    const div = document.createElement('div'); div.className='cart-item';
    div.innerHTML = `<img src="${it.img}" alt="${it.title}" /><div style="flex:1"><strong>${it.title}</strong><div>${formatCOP(it.price)} COP x ${it.qty}</div></div>
      <div style="display:flex;flex-direction:column;gap:.25rem">
        <button class="qtyplus" data-id="${it.id}">+</button>
        <button class="qtyminus" data-id="${it.id}">-</button>
      </div>`;
    cartItemsEl.appendChild(div);
  });
  cartCountEl.innerText = count;
  cartTotalEl.innerText = formatCOP(total);
  // attach qty handlers
  document.querySelectorAll('.qtyplus').forEach(b=>b.addEventListener('click', e=>{
    const id=e.target.dataset.id; CART.find(c=>c.id===id).qty++; saveCart();
  }));
  document.querySelectorAll('.qtyminus').forEach(b=>b.addEventListener('click', e=>{
    const id=e.target.dataset.id; const i=CART.findIndex(c=>c.id===id);
    if(i>-1){ CART[i].qty--; if(CART[i].qty<=0) CART.splice(i,1); saveCart(); }
  }));
}
cartToggle.addEventListener('click', ()=>{ cartDrawer.classList.toggle('open'); cartDrawer.setAttribute('aria-hidden', cartDrawer.classList.contains('open')?'false':'true'); });
closeCart.addEventListener('click', ()=>{ cartDrawer.classList.remove('open'); });

checkoutBtn.addEventListener('click', checkout);
cartWhatsapp.addEventListener('click', checkoutWhatsApp);

function checkout(){
  // send items to /api/createCheckout
  const payload = {items: CART.map(i=>({id:i.id,title:i.title,priceCOP:i.price,qty:i.qty}))};
  fetch('/.netlify/functions/createCheckout', {
    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)
  }).then(r=>r.json()).then(data=>{
    if(data && data.url){ window.location.href = data.url; }
    else {
      // fallback: open whatsapp
      checkoutWhatsApp();
    }
  }).catch(err=>{
    console.error(err); checkoutWhatsApp();
  });
}

function checkoutWhatsApp(){
  if(CART.length===0){ showToast('El carrito está vacío'); return; }
  const lines = CART.map(i=>`${i.qty} x ${i.title} - ${formatCOP(i.price)} COP`).join('%0A');
  const total = CART.reduce((s,i)=>s+i.price*i.qty,0);
  const msg = `Hola! Quiero comprar:%0A${lines}%0ATotal: ${formatCOP(total)} COP`;
  window.open(`https://wa.me/573202301202?text=${msg}`, '_blank');
}

// Booking form
const bookingForm = document.getElementById('bookingForm');
const bookingMsg = document.getElementById('bookingMsg');
const bookingSelect = bookingForm.querySelector('select[name="serviceId"]');
const bookingWhatsapp = document.getElementById('bookingWhatsapp');

function populateServiceOptions(){
  SERVICES.forEach(s=>{
    const opt = document.createElement('option'); opt.value=s.id; opt.innerText = `${s.title} — ${formatCOP(s.price)} COP`;
    bookingSelect.appendChild(opt);
  });
}
bookingForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const fd = new FormData(bookingForm);
  const body = {name:fd.get('name'), email:fd.get('email'), phone:fd.get('phone'), date:fd.get('date'), time:fd.get('time'), serviceId:fd.get('serviceId')};
  // basic validation
  if(!body.name||!body.email||!body.phone||!body.date||!body.time){ bookingMsg.innerText='Por favor complete los campos requeridos.'; return; }
  bookingMsg.innerText='Enviando...';
  fetch('/.netlify/functions/book', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
    .then(r=>r.json()).then(res=>{
      if(res && res.success){ bookingMsg.innerText='Reserva confirmada. Revisa tu correo.'; bookingForm.reset(); }
      else {
        bookingMsg.innerText='No se pudo agendar (modo demo). Abriendo WhatsApp...';
        openBookingWhatsApp(body);
      }
    }).catch(err=>{
      console.error(err); bookingMsg.innerText='Error. Abriendo WhatsApp...'; openBookingWhatsApp(body);
    });
});

bookingWhatsapp.addEventListener('click', ()=>{
  const fd = new FormData(bookingForm);
  openBookingWhatsApp({
    name: fd.get('name')||'',
    email: fd.get('email')||'',
    phone: fd.get('phone')||'',
    date: fd.get('date')||'',
    time: fd.get('time')||'',
    serviceId: fd.get('serviceId')||''
  });
});

function openBookingWhatsApp(b){
  const service = SERVICES.find(s=>s.id===b.serviceId);
  const sTitle = service ? service.title : 'Sin servicio';
  const msg = `Hola Mily, deseo agendar una cita.%0ANombre: ${b.name}%0AEmail: ${b.email}%0ATel: ${b.phone}%0AServicio: ${sTitle}%0AFecha: ${b.date}%0AHora: ${b.time}`;
  window.open(`https://wa.me/573202301202?text=${msg}`, '_blank');
}

function openBookingPrefill(service){
  // open agenda section and prefill select
  document.querySelector('a[href="#agenda"]')?.click();
  bookingForm.querySelector('select[name="serviceId"]').value = service.id;
  window.scrollTo({top: document.getElementById('agenda').offsetTop - 80, behavior:'smooth'});
  showToast('Formulario de agenda pre-llenado con servicio seleccionado');
}

// Toast
function showToast(msg){
  const t = document.createElement('div'); t.className='toast'; t.innerText=msg;
  Object.assign(t.style,{position:'fixed',left:'50%',transform:'translateX(-50%)',bottom:'6rem',background:'#222',color:'#fff',padding:'0.6rem 1rem',borderRadius:'8px',zIndex:120})
  document.body.appendChild(t); setTimeout(()=>t.remove(),2500);
}

// Modal bookings / accessibility handled above

// Init
renderGrid(); populateServiceOptions(); renderCart();

// Nav behavior and intersection animations
document.querySelectorAll('.nav-links a').forEach(a=>{
  a.addEventListener('click', (e)=>{
    // smooth handled by CSS; add fade effect
    document.querySelectorAll('.section').forEach(s=>s.style.opacity=0.6);
    setTimeout(()=>document.querySelectorAll('.section').forEach(s=>s.style.opacity=1),400);
  });
});

// Hambuger
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', ()=> document.getElementById('navLinks').classList.toggle('open'));

// Intersection Observer for reveal
const sections = document.querySelectorAll('.section');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(ent=>{
    if(ent.isIntersecting){ ent.target.style.opacity=1; ent.target.style.transform='translateY(0)'; }
    else { ent.target.style.opacity=0; ent.target.style.transform='translateY(20px)'; }
  });
},{threshold:0.15});
sections.forEach(s=>{ s.style.opacity=0; s.style.transform='translateY(20px)'; io.observe(s); });

// Simple accessibility: trap focus in modal (basic)
document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') hideModal(); });

// Expose for debugging
window.APP = {SERVICES, PRODUCTS, CART};
