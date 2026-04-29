const menus = {
  entrantes: [
    { name: 'Gyoza de cerdo', desc: '6 piezas. Masa artesanal, salsa ponzu.', price: '8,50€', badge: null, img: 'img/gyoza.jpg' },
    { name: 'Edamame', desc: 'Vainas de soja al vapor con sal marina.', price: '5,00€', badge: null, img: 'img/gyoza.jpg' },
    { name: 'Takoyaki', desc: 'Bolitas de pulpo con mayonesa y bonito.', price: '9,00€', badge: 'Favorito', img: 'img/gyoza.jpg' },
    { name: 'Miso Shiru', desc: 'Sopa de miso tradicional con tofu y wakame.', price: '4,50€', badge: null, img: 'img/gyoza.jpg' },
    { name: 'Agedashi Tofu', desc: 'Tofu frito en salsa dashi con nabo rallado.', price: '7,50€', badge: null, img: 'img/gyoza.jpg' },
    { name: 'Karaage', desc: 'Pollo frito japonés con limón y mayo.', price: '10,00€', badge: 'Favorito', img: 'img/gyoza.jpg' },
  ],
  sushi: [
    { name: 'Nigiri salmón (2 pzs)', desc: 'Salmón fresco sobre arroz de sushi.', price: '6,00€', badge: null, img: 'img/sushi.jpg' },
    { name: 'Nigiri atún (2 pzs)', desc: 'Atún rojo sobre arroz de sushi.', price: '7,00€', badge: null, img: 'img/sushi.jpg' },
    { name: 'Sashimi mixto (8 pzs)', desc: 'Selección del chef: salmón, atún, dorada.', price: '18,00€', badge: 'Chef', img: 'img/sushi.jpg' },
    { name: 'Roll California', desc: 'Cangrejo, aguacate, pepino. 8 piezas.', price: '12,00€', badge: null, img: 'img/sushi.jpg' },
    { name: 'Roll Spicy Tuna', desc: 'Atún picante, sriracha, pepino. 8 pzs.', price: '14,00€', badge: 'Picante', img: 'img/sushi.jpg' },
    { name: 'Roll Tempura Langostino', desc: 'Langostino tempura, queso, aguacate.', price: '15,00€', badge: 'Favorito', img: 'img/sushi.jpg' },
  ],
  principales: [
    { name: 'Ramen Tonkotsu', desc: 'Caldo de cerdo 12h, chashu, huevo marinado.', price: '16,00€', badge: 'Favorito', img: 'img/ramen.jpg' },
    { name: 'Ramen Miso', desc: 'Caldo de miso, maíz, mantequilla, nori.', price: '14,50€', badge: null, img: 'img/ramen.jpg' },
    { name: 'Katsu Curry', desc: 'Filete de cerdo empanado con curry japonés.', price: '17,00€', badge: null, img: 'img/ramen.jpg' },
    { name: 'Teriyaki de salmón', desc: 'Salmón glaseado, arroz, ensalada de algas.', price: '18,00€', badge: null, img: 'img/ramen.jpg' },
    { name: 'Tempura mixta', desc: 'Gambas y verduras en tempura con salsa tentsuyu.', price: '16,50€', badge: null, img: 'img/ramen.jpg' },
    { name: 'Yakisoba de ternera', desc: 'Fideos salteados con ternera wagyu y verduras.', price: '19,00€', badge: 'Chef', img: 'img/ramen.jpg' },
  ],
  postres: [
    { name: 'Mochi de té verde', desc: '3 piezas. Relleno de helado matcha.', price: '6,50€', badge: null, img: 'img/mochi.jpg' },
    { name: 'Dorayaki', desc: 'Bizcochos japoneses con anko de azuki.', price: '5,50€', badge: null, img: 'img/mochi.jpg' },
    { name: 'Helado de sésamo negro', desc: 'Con salsa de caramelo de miso.', price: '6,00€', badge: 'Favorito', img: 'img/mochi.jpg' },
    { name: 'Tarta de queso japonesa', desc: 'Ligera y esponjosa. Textura de soufflé.', price: '7,00€', badge: null, img: 'img/mochi.jpg' },
  ],
  bebidas: [
    { name: 'Sake junmai', desc: 'Copa 150ml. Seco, notas de arroz.', price: '7,00€', badge: null, img: 'img/sake.jpg' },
    { name: 'Umeshu', desc: 'Licor de ciruela japonesa. Copa 100ml.', price: '6,00€', badge: null, img: 'img/sake.jpg' },
    { name: 'Té verde sencha', desc: 'Tetera para dos personas.', price: '4,50€', badge: null, img: 'img/sake.jpg' },
    { name: 'Cervezas japonesas', desc: 'Asahi, Sapporo, Kirin.', price: '3,50€', badge: null, img: 'img/sake.jpg' },
    { name: 'Ramune', desc: 'Refresco japonés: original, fresa, melón.', price: '4,00€', badge: null, img: 'img/sake.jpg' },
    { name: 'Agua mineral', desc: 'Con o sin gas 500ml.', price: '2,00€', badge: null, img: 'img/sake.jpg' },
  ]
};

function showMenu(cat, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('menu-content').innerHTML = menus[cat].map(i => `
    <div class="menu-item">
      <img class="menu-item-img" src="${i.img}" alt="${i.name}">
      <div class="menu-item-info">
        <h4>${i.name}</h4>
        <p>${i.desc}</p>
      </div>
      <div class="menu-item-right">
        <span class="menu-price">${i.price}</span>
        ${i.badge ? `<span class="menu-badge">${i.badge}</span>` : ''}
      </div>
    </div>
  `).join('');
}

function goTo(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function toggleMenu() {
  document.getElementById('ham').classList.toggle('open');
  document.getElementById('mobile-menu').classList.toggle('open');
}

function enviarReserva() {
  const nombre = document.getElementById('res-nombre').value;
  const tel = document.getElementById('res-tel').value;
  const fecha = document.getElementById('res-fecha').value;
  if (!nombre || !tel || !fecha) {
    alert('Por favor completa nombre, teléfono y fecha.');
    return;
  }
  document.getElementById('success-msg').style.display = 'block';
  document.querySelector('.form-submit').style.display = 'none';
}

showMenu('entrantes', document.querySelector('.tab'));
