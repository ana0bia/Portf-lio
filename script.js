[/* ================= REVEAL (topo para evitar ReferenceError) ================= */
let observador;

function observarReveal(){
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visivel'));
    return;
  }
  if (!observador) {
    observador = new IntersectionObserver(entradas => {
      entradas.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visivel');
          observador.unobserve(e.target);
        }
      });
    }, { threshold: .12 });
  }
  document.querySelectorAll('.reveal:not(.visivel)').forEach(el => observador.observe(el));
}

/* ================= DADOS ================= */
const divisoes = [
  {t:"Divisão reta", d:"Linhas retas e organizadas, geralmente paralelas, criando um visual alinhado e clássico.", i:"≡"},
  {t:"Zigue-zague", d:"Linhas anguladas que criam desenhos geométricos e um visual diferenciado.", i:"⚡"},
  {t:"Divisão lateral", d:"Seções direcionadas para um dos lados, acompanhando o formato da cabeça.", i:"↗"},
  {t:"Divisão diagonal", d:"Linhas inclinadas que proporcionam movimento e diferentes distribuições.", i:"⟋"},
  {t:"Divisão curva", d:"Seções arredondadas que acompanham trajetos curvos e criam desenhos fluidos.", i:"◠"},
  {t:"Geométricas e combinadas", d:"Mistura de formatos, direções e tamanhos para desenhos personalizados.", i:"◇"}
];

const tipos = [
  {t:"Nagô", d:"Trança rente ao couro cabeludo, com adição gradual de mechas.", i:"❋"},
  {t:"Boxeadora", d:"Geralmente duas tranças embutidas, uma de cada lado.", i:"⋈"},
  {t:"Tranças laterais", d:"Tranças direcionadas para uma ou ambas as laterais.", i:"↔"},
  {t:"Twist", d:"Entrelaçamento de duas mechas em formato de torção.", i:"🌀"},
  {t:"Trança tiara", d:"Trança ao redor da região frontal, formando uma faixa.", i:"◯"},
  {t:"Pontas cacheadas", d:"Tranças com pontas soltas e finalização cacheada.", i:"≈"}
];

/* Troque os caminhos abaixo pelas suas fotos reais */
const trabalhos = [
  {img:"fotos/trabalho01.jpg", t:"Tranças embutidas", cat:"Boxeadora", d:"Divisões alinhadas, diferentes direções e acabamento com pontas soltas."},
  {img:"fotos/trabalho02.jpg", t:"Trança tiara", cat:"Tiara", d:"Trança contornando a região frontal com cabelo solto cacheado."},
  {img:"fotos/trabalho03.jpg", t:"Nagô com múltiplas divisões", cat:"Nagô", d:"Várias seções e linhas, com miçangas e pontas cacheadas."}
];

const cuidados = [
  {t:"Antes", itens:["Envie uma fotografia atual do cabelo.","Escolha uma referência do penteado desejado.","Informe comprimento e volume.","Combine o uso de jumbo ou outros materiais.","Confirme valor e tempo estimado.","Informe sensibilidade no couro cabeludo."]},
  {t:"Durante", itens:["O penteado não deve provocar dor intensa.","Evite repuxamento excessivo.","Comunique qualquer desconforto.","Respeite os limites do couro cabeludo e dos fios."]},
  {t:"Depois", itens:["Evite puxar as tranças com força.","Siga as orientações de manutenção.","Observe sinais de irritação.","Procure orientação caso ocorram reações persistentes."]}
];

/* ================= CARDS ================= */
function criarCard(x){
  const el = document.createElement('div');
  el.className = 'card reveal';
  el.innerHTML = `<div class="icone">${x.i || '✦'}</div><h3>${x.t}</h3><p>${x.d}</p>`;
  return el;
}
document.getElementById('gridDivisoes').append(...divisoes.map(criarCard));
document.getElementById('gridTipos').append(...tipos.map(criarCard));

/* ================= GALERIA + FILTROS ================= */
const galeria = document.getElementById('galeria');
const filtros = document.getElementById('filtros');
const cats = ['Todos', ...new Set(trabalhos.map(t => t.cat))];
let listaAtual = trabalhos.slice();

cats.forEach((c, i) => {
  const b = document.createElement('button');
  b.className = 'filtro' + (i === 0 ? ' ativo' : '');
  b.textContent = c;
  b.onclick = () => {
    document.querySelectorAll('.filtro').forEach(f => f.classList.remove('ativo'));
    b.classList.add('ativo');
    renderGaleria(c);
  };
  filtros.appendChild(b);
});

function renderGaleria(cat = 'Todos'){
  galeria.innerHTML = '';
  listaAtual = cat === 'Todos' ? trabalhos.slice() : trabalhos.filter(t => t.cat === cat);

  listaAtual.forEach((t, idx) => {
    const el = document.createElement('div');
    el.className = 'foto reveal';
    const src = t.img || 'https://placehold.co/600x750/E8DCCB/765746?text=Sem+foto';
    el.innerHTML = `
      <img src="${src}" alt="${t.t}" loading="lazy"
           onerror="this.src='https://placehold.co/600x750/E8DCCB/765746?text=Sem+foto'">
      <span class="tag">${t.t}</span>
      <span class="ver">ver</span>`;
    el.onclick = () => abrirModal(idx);
    galeria.appendChild(el);
  });

  observarReveal();
}
renderGaleria();

/* ================= MODAL ================= */
const modal = document.getElementById('modal');
let indiceAtual = 0;

function abrirModal(i){
  indiceAtual = i;
  const t = listaAtual[i];
  const src = t.img || 'https://placehold.co/800x1000/E8DCCB/765746?text=Sem+foto';

  document.getElementById('modalImg').src = src;
  document.getElementById('modalImg').alt = t.t;
  document.getElementById('modalTitulo').textContent = t.t;
  document.getElementById('modalDesc').textContent = t.d;
  document.getElementById('modalCat').textContent = t.cat;

  modal.classList.add('aberto');
  document.body.style.overflow = 'hidden';
}

function fecharModal(){
  modal.classList.remove('aberto');
  document.body.style.overflow = '';
}

function navegar(delta){
  indiceAtual = (indiceAtual + delta + listaAtual.length) % listaAtual.length;
  abrirModal(indiceAtual);
}

document.getElementById('modalFechar').onclick = fecharModal;
document.getElementById('modalAnterior').onclick = () => navegar(-1);
document.getElementById('modalProxima').onclick = () => navegar(1);
modal.onclick = e => { if (e.target === modal) fecharModal(); };

document.addEventListener('keydown', e => {
  if (!modal.classList.contains('aberto')) return;
  if (e.key === 'Escape') fecharModal();
  if (e.key === 'ArrowLeft') navegar(-1);
  if (e.key === 'ArrowRight') navegar(1);
});

/* ================= ABAS CUIDADOS ================= */
const abasBotoes = document.getElementById('abasBotoes');
const abasConteudo = document.getElementById('abasConteudo');
const indicador = document.createElement('span');
indicador.className = 'abas-indicador';
abasBotoes.appendChild(indicador);

cuidados.forEach((c, i) => {
  const b = document.createElement('button');
  b.textContent = c.t;
  if (i === 0) b.classList.add('ativo');
  b.onclick = () => ativarAba(i);
  abasBotoes.appendChild(b);

  const p = document.createElement('div');
  p.className = 'painel' + (i === 0 ? ' ativo' : '');
  p.innerHTML = `<ul>${c.itens.map(x => `<li>${x}</li>`).join('')}</ul>`;
  abasConteudo.appendChild(p);
});

function ativarAba(i){
  const botoes = abasBotoes.querySelectorAll('button');
  const paineis = abasConteudo.querySelectorAll('.painel');
  botoes.forEach((b, j) => b.classList.toggle('ativo', j === i));
  paineis.forEach((p, j) => p.classList.toggle('ativo', j === i));

  const b = botoes[i];
  indicador.style.width = b.offsetWidth + 'px';
  indicador.style.left = b.offsetLeft + 'px';
}

window.addEventListener('load', () => ativarAba(0));
window.addEventListener('resize', () => {
  const ativo = abasBotoes.querySelector('button.ativo');
  if (ativo) {
    indicador.style.width = ativo.offsetWidth + 'px';
    indicador.style.left = ativo.offsetLeft + 'px';
  }
});

/* ================= FORMULÁRIO -> WHATSAPP ================= */
/* ⚠️ TROQUE SEUNUMERO PELO SEU NÚMERO: 55 + DDD + número (ex.: 5511999999999) */
document.getElementById('formOrcamento').onsubmit = e => {
  e.preventDefault();
  const nome     = document.getElementById('nome').value;
  const modelo   = document.getElementById('modelo').value;
  const cabelo   = document.getElementById('cabelo').value;
  const material = document.getElementById('material').value;

  const msg =
    `Olá! Sou ${nome}.\n` +
    `Gostaria de um orçamento para: ${modelo}.\n` +
    `Cabelo: ${cabelo || '-'}.\n` +
    `Material: ${material || '-'}.`;

  window.open(`https://wa.me/SEUNUMERO?text=${encodeURIComponent(msg)}`, '_blank');
};

/* ================= HEADER + PROGRESSO + MENU ATIVO ================= */
const header = document.getElementById('header');
const progresso = document.getElementById('progresso');
const linksMenu = [...document.querySelectorAll('.menu a')];

function onScroll(){
  const y = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  progresso.style.width = (y / docH * 100) + '%';
  header.classList.toggle('compacto', y > 20);

  let atual = '';
  document.querySelectorAll('section[id]').forEach(s => {
    if (s.getBoundingClientRect().top <= 120) atual = s.id;
  });
  linksMenu.forEach(a => {
    a.classList.toggle('ativo', a.getAttribute('href') === '#' + atual);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ================= MENU MOBILE ================= */
const menu = document.getElementById('menu');
const toggle = document.getElementById('menuToggle');
toggle.onclick = () => menu.classList.toggle('aberto');
linksMenu.forEach(a => a.onclick = () => menu.classList.remove('aberto'));]