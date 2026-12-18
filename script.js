/* =====================================================================
   CONFIGURAÇÃO RÁPIDA
   ===================================================================== */
const CONFIG = {
  telefoneExibicao: "+55 79 9803-8292",
  telefoneLink:     "557998038292",
  cidade:           "Estância",
  estado:           "Sergipe",
  bairro:           "Jardim Clea",
  ano:              new Date().getFullYear()
};

const AGENDA = {
  antecedenciaMinimaDias: 0,
  periodosSugeridos: ["Manhã", "Tarde", "Noite"],
  datasBloqueadas: []
};

/* ================= APLICAR CONFIG ================= */
document.querySelectorAll('[data-zap]').forEach(el => {
  el.href = `https://wa.me/${CONFIG.telefoneLink}`;
});
document.querySelectorAll('[data-telefone]').forEach(el => {
  el.textContent = CONFIG.telefoneExibicao;
});
document.querySelectorAll('[data-local]').forEach(el => {
  el.textContent = `${CONFIG.cidade} — ${CONFIG.estado} · ${CONFIG.bairro}`;
});
document.querySelectorAll('[data-ano]').forEach(el => {
  el.textContent = CONFIG.ano;
});

/* ================= REVEAL ================= */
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

/* =====================================================================
   GUIA ÚNICO DE TAMANHOS E DIVISÕES
   ===================================================================== */
const guiaTamanhos = [
  { nome:"Extra Grande",  divisoes:"4 a 6 partes",    grossura:"Trança grossa",      perfil:"Rápido",      bolinha:26 },
  { nome:"Grande",        divisoes:"6 a 9 partes",    grossura:"Média-grossa",       perfil:"Equilibrado", bolinha:21 },
  { nome:"Médio",         divisoes:"8 a 11 partes",   grossura:"Trança média",       perfil:"Clássico",    bolinha:17 },
  { nome:"Pequeno",       divisoes:"10 a 16 partes",  grossura:"Trança fina",        perfil:"Detalhado",   bolinha:13 },
  { nome:"Extra Pequeno", divisoes:"10 a 16+ partes", grossura:"Bem fina",           perfil:"Delicado",    bolinha:9  }
];

/* ================= SUB-BLOCO 1: BOX BRAIDS ================= */
const boxBraids = [
  {
    t:"Box Braids sem Cacho",
    d:"Box braids com divisões geométricas e acabamento reto, em diferentes tamanhos e grossuras.",
    ind:"Clássico, versátil e fácil de manter.",
    i:"⋈",
    tags:["Sem cacho","5 tamanhos"],
    imgs:["fotos/boxbraids-1.jpg","fotos/boxbraids-2.jpg","fotos/boxbraids-3.jpg"]
  },
  {
    t:"Box Braids com Cacho",
    d:"Box braids com pontas cacheadas, unindo a definição das divisões ao movimento dos cachos.",
    ind:"Para quem gosta de textura e volume nas pontas.",
    i:"≈",
    tags:["Com cacho","Volume"],
    imgs:["fotos/boxbraids-cacho-1.jpg","fotos/boxbraids-cacho-2.jpg","fotos/boxbraids-cacho-3.jpg"]
  },
  {
    t:"Box Braids com Topo Nagô",
    d:"Box braids com topo nagô: tranças definidas na raiz e acabamento versátil no comprimento.",
    ind:"Une o desenho do nagô à leveza das box braids.",
    i:"❋",
    tags:["Topo nagô","Com cacho","Sem cacho"],
    imgs:["fotos/boxbraids-nago-1.jpg","fotos/boxbraids-nago-2.jpg","fotos/boxbraids-nago-3.jpg"]
  }
];

/* ================= SUB-BLOCO 2: TÉCNICAS DE TRANÇA ================= */
const tecnicasTranca = [
  {
    t:"Nó tradicional",
    d:"Método clássico em que a mecha é presa na raiz com nó antes de iniciar o trançado. Acabamento firme e definido.",
    ind:"Tradicional, resistente e com boa durabilidade.",
    i:"◉",
    tags:["Nó tradicional","Clássico","Firme"],
    imgs:["fotos/no-tradicional-1.jpg","fotos/no-tradicional-2.jpg","fotos/no-tradicional-3.jpg"]
  },
  {
    t:"Método Knotless",
    d:"Método sem nó: a mecha é inserida de forma contínua, sem o volume extra na raiz. Tensão mais leve e aparência natural.",
    ind:"Mais leve, natural e confortável para o couro cabeludo.",
    i:"◌",
    tags:["Knotless","Sem nó","Natural"],
    imgs:["fotos/knotless-1.jpg","fotos/knotless-2.jpg","fotos/knotless-3.jpg"]
  },
  {
    t:"Entrelace / Crochet Braids",
    d:"Técnica de entrelace para fixar mechas com acabamento natural e possibilidade de diferentes comprimentos e texturas.",
    ind:"Visual natural, leve e versátil.",
    i:"⟿",
    tags:["Entrelace","Leve","Natural"],
    imgs:["fotos/entrelace-1.jpg","fotos/entrelace-2.jpg","fotos/entrelace-3.jpg"]
  }
];

/* ================= SUB-BLOCO 3: DIVISÕES ================= */
const divisoes = [
  {
    t:"Divisão reta",
    d:"Linhas retas e organizadas, geralmente paralelas, criando um visual alinhado e clássico.",
    i:"≡",
    imgs:["fotos/divisao-reta-1.jpg","fotos/divisao-reta-2.jpg","fotos/divisao-reta-3.jpg"]
  },
  {
    t:"Divisão em curva",
    d:"Seções arredondadas que acompanham trajetos curvos e criam desenhos mais fluidos.",
    i:"◠",
    imgs:["fotos/divisao-curva-1.jpg","fotos/divisao-curva-2.jpg","fotos/divisao-curva-3.jpg"]
  },
  {
    t:"Divisão diagonal",
    d:"Linhas inclinadas que proporcionam movimento e diferentes possibilidades de distribuição.",
    i:"⟋",
    imgs:["fotos/divisao-diagonal-1.jpg","fotos/divisao-diagonal-2.jpg","fotos/divisao-diagonal-3.jpg"]
  },
  {
    t:"Divisões geométricas e combinadas",
    d:"Mistura de formatos, direções e tamanhos para criar desenhos personalizados.",
    i:"◇",
    imgs:["fotos/divisao-combinada-1.jpg","fotos/divisao-combinada-2.jpg","fotos/divisao-combinada-3.jpg"]
  }
];

/* ================= SUB-BLOCO 4: ESTILOS DE TRANÇA NAGÔ ================= */
const nagoEstilos = [
  {
    t:"Nagô lateral",
    d:"Tranças nagô direcionadas para uma das laterais da cabeça, criando um visual delicado ou destacado.",
    i:"↔",
    tags:["Lateral","Desenho"],
    imgs:["fotos/nago-lateral-1.jpg","fotos/nago-lateral-2.jpg","fotos/nago-lateral-3.jpg"]
  },
  {
    t:"Nagô tiara",
    d:"Trança nagô contornando a parte frontal/superior, com efeito de faixa delicada.",
    i:"◯",
    tags:["Tiara","Efeito faixa"],
    imgs:["fotos/nago-tiara-1.jpg","fotos/nago-tiara-2.jpg","fotos/nago-tiara-3.jpg"]
  },
  {
    t:"Nagô estilizado",
    d:"Modelos mais estilizados com divisões combinadas, curvas e desenhos personalizados.",
    i:"✦",
    tags:["Estilizado","Desenhos personalizados"],
    imgs:["fotos/nago-estilizado-1.jpg","fotos/nago-estilizado-2.jpg","fotos/nago-estilizado-3.jpg"]
  }
];

/* ================= PENTEADOS ================= */
const penteados = [
  {
    t:"Escova modelada",
    d:"Escova com movimento e acabamento leve para o dia a dia ou ocasiões especiais.",
    i:"≈",
    tags:["Escova","Movimento","Simples"],
    imgs:["fotos/escova-1.jpg","fotos/escova-2.jpg","fotos/escova-3.jpg"]
  },
  {
    t:"Babyliss",
    d:"Modelagem com babyliss para ondas e cachos definidos, com acabamento elegante.",
    i:"✦",
    tags:["Babyliss","Ondas","Elegante"],
    imgs:["fotos/babyliss-1.jpg","fotos/babyliss-2.jpg","fotos/babyliss-3.jpg"]
  },
  {
    t:"Penteado lateral",
    d:"Penteados laterais com escova, ondas ou babyliss, valorizando o formato do rosto.",
    i:"↔",
    tags:["Lateral","Elegante","Escova"],
    imgs:["fotos/penteado-lateral-1.jpg","fotos/penteado-lateral-2.jpg","fotos/penteado-lateral-3.jpg"]
  }
];

/* ================= SERVIÇOS ================= */
const servicos = [
  { t:"Box Braids sem Cacho", d:"Box braids com divisões geométricas e acabamento reto, em diferentes tamanhos e grossuras.", ind:"Clássico, versátil e fácil de manter.", i:"⋈", tags:["Sem cacho","5 tamanhos"], imgs:["fotos/boxbraids-1.jpg","fotos/boxbraids-2.jpg","fotos/boxbraids-3.jpg"] },
  { t:"Box Braids com Cacho", d:"Box braids com pontas cacheadas, unindo a definição das divisões ao movimento dos cachos.", ind:"Para quem gosta de textura e volume nas pontas.", i:"≈", tags:["Com cacho","Volume"], imgs:["fotos/boxbraids-cacho-1.jpg","fotos/boxbraids-cacho-2.jpg","fotos/boxbraids-cacho-3.jpg"] },
  { t:"Nagô", d:"Tranças rente ao couro cabeludo com divisões e desenhos personalizados.", ind:"Definição e desenho no couro cabeludo.", i:"❋", tags:["Divisões","Desenhos"], imgs:["fotos/nago-1.jpg","fotos/nago-2.jpg","fotos/nago-3.jpg"] },
  { t:"Twist", d:"Torção de mechas e trança em formato de tiara contornando a parte frontal.", ind:"Textura e efeito faixa delicado.", i:"🌀", tags:["Twist","Tiara"], imgs:["fotos/twist-1.jpg","fotos/tiara-1.jpg","fotos/tiara-2.jpg"] },
  { t:"Penteados", d:"Modelagens com cachos, babyliss e composições com tranças.", ind:"Para ocasiões especiais e produção de visual.", i:"✦", tags:["Cachos","Babyliss"], imgs:["fotos/finalizacao-1.jpg","fotos/finalizacao-2.jpg","fotos/finalizacao-3.jpg"] }
];

/* ================= PORTFÓLIO (8 QUADRADINHOS) ================= */
const trabalhos = [
  {
    img:"fotos/trabalho01.jpg",
    t:"Box braids com divisões",
    cat:"Box Braids",
    d:"Box braids com divisões geométricas e acabamento com pontas soltas."
  },
  {
    img:"fotos/trabalho02.jpg",
    t:"Nagô com desenho",
    cat:"Nagô",
    d:"Nagô com divisões combinadas e acabamento caprichado."
  },
  {
    img:"fotos/trabalho03.jpg",
    t:"Trança tiara",
    cat:"Tiara",
    d:"Trança tiara com modelagem delicada."
  },
  {
    img:"fotos/trabalho04.jpg",
    t:"Box braids com cacho",
    cat:"Box Braids",
    d:"Box braids com pontas cacheadas e movimento natural."
  },
  {
    img:"fotos/trabalho05.jpg",
    t:"Nagô lateral",
    cat:"Nagô",
    d:"Nagô lateral com desenho suave e acabamento delicado."
  },
  {
    img:"fotos/trabalho06.jpg",
    t:"Twist",
    cat:"Twist",
    d:"Torção de mechas com textura marcante e acabamento elegante."
  },
  {
    img:"fotos/trabalho07.jpg",
    t:"Escova modelada",
    cat:"Penteados",
    d:"Escova com movimento e acabamento leve para ocasiões especiais."
  },
  {
    img:"fotos/trabalho08.jpg",
    t:"Penteado lateral",
    cat:"Penteados",
    d:"Penteado lateral com ondas suaves, valorizando o rosto."
  }
];

/* ================= CUIDADOS ================= */
const cuidadosPos = [
  "Evite puxar ou apertar as tranças.",
  "Mantenha o couro cabeludo limpo, respeitando as necessidades do seu cabelo e do penteado.",
  "Evite excesso de produtos que possam deixar resíduos.",
  "Proteja os cabelos durante o sono, utilizando acessórios adequados.",
  "Não prolongue o uso do penteado além do período recomendado.",
  "Caso sinta dor, irritação ou desconforto persistente, procure orientação e considere retirar o penteado."
];
const cuidadosAtendimento = [
  "Conversar sobre o estilo desejado antes de iniciar o procedimento.",
  "Observar as características e necessidades dos cabelos.",
  "Organizar as divisões e trabalhar com atenção aos detalhes.",
  "Buscar um acabamento cuidadoso.",
  "Orientar sobre os cuidados básicos após o atendimento."
];

/* ================= FAQ ================= */
const faq = [
  {p:"Preciso agendar com antecedência?", r:"Sim. O atendimento é realizado mediante agendamento. Entre em contato para consultar os horários disponíveis."},
  {p:"Como escolho o tamanho da trança?", r:"Você pode escolher entre Extra Grande, Grande, Médio, Pequeno e Extra Pequeno. Tranças maiores têm instalação mais rápida e visual marcante; menores têm mais detalhe e instalação mais longa."},
  {p:"Qual a diferença entre com cacho e sem cacho?", r:"As box braids sem cacho têm acabamento reto e clássico. Com cacho, as pontas são modeladas em cachos, trazendo movimento e textura."},
  {p:"Posso levar uma referência de penteado?", r:"Sim! Você pode enviar uma imagem ou apresentar uma referência do estilo que gostaria de fazer. Assim, conversamos sobre as possibilidades de execução."},
  {p:"Onde são realizados os atendimentos?", r:`Os atendimentos acontecem em ${CONFIG.cidade} — ${CONFIG.estado}, bairro ${CONFIG.bairro}. Entre em contato para receber as informações completas.`}
];

/* ================= HELPER: CARD COM 3 IMAGENS ================= */
function criarCardComTrio(item){
  const el = document.createElement('div');
  el.className = 'servico-card reveal';

  const imgs = (item.imgs && item.imgs.length) ? item.imgs : ['', '', ''];
  const trioHTML = imgs.slice(0, 3).map((src, idx) => {
    const fallback = `https://placehold.co/300x300/E8DCCB/765746?text=${encodeURIComponent(item.t)}+${idx + 1}`;
    const finalSrc = src || fallback;
    return `
      <div class="mini-foto">
        <img src="${finalSrc}" alt="${item.t} ${idx + 1}" loading="lazy"
             onerror="this.src='${fallback}'">
        <span class="num">${idx + 1}</span>
      </div>`;
  }).join('');

  const tagsHTML = (item.tags && item.tags.length)
    ? `<div class="tags">${item.tags.map(t => `<span class="tag-modelo">${t}</span>`).join('')}</div>` : '';

  el.innerHTML = `
    <div class="trio">${trioHTML}</div>
    ${tagsHTML}
    <div class="icone">${item.i || '✦'}</div>
    <h3>${item.t}</h3>
    <p>${item.d}</p>
    ${item.ind ? `<div class="indicacao"><strong>Indicação:</strong> ${item.ind}</div>` : ''}
    <div class="valor"><span>A partir de</span><span>R$ [VALOR]</span></div>
  `;

  el.querySelectorAll('.mini-foto').forEach(foto => {
    foto.onclick = () => {
      const srcImg = foto.querySelector('img').src;
      abrirModalPersonalizado(srcImg, item.t, item.d, item.t);
    };
  });

  return el;
}

/* ================= RENDER: QUADRO ÚNICO DE GUIA ================= */
function renderGuiaUnico(){
  const box = document.getElementById('guiaUnico');
  if (!box) return;

  box.innerHTML = `
    <div class="guia-unico-topo">
      <div>
        <div class="eyebrow">Guia de divisões e tamanhos</div>
        <h3>Escolha o tamanho ideal para o seu penteado.</h3>
      </div>
      <p>
        A quantidade de divisões e a grossura mudam o resultado, o tempo de execução e o peso do penteado.
        Use o guia como referência — a definição final é feita junto no WhatsApp.
      </p>
    </div>

    <div class="guia-grade">
      ${guiaTamanhos.map(g => `
        <div class="tam-card">
          <span class="bolinha" style="--tam:${g.bolinha}px"></span>
          <strong>${g.nome}</strong>
          <span class="divisoes">${g.divisoes}</span>
          <span class="grossura">${g.grossura}</span>
          <em>${g.perfil}</em>
        </div>
      `).join('')}
    </div>

    <div class="guia-dicas">
      <div>
        <h4>Como escolher</h4>
        <ul>
          <li>Tranças maiores = instalação mais rápida, visual marcante e menos peso.</li>
          <li>Tranças menores = mais detalhe, instalação mais longa e visual delicado.</li>
          <li>Considere estilo de vida, tipo de cabelo e tempo de duração desejado.</li>
        </ul>
      </div>
      <div>
        <h4>Divisões e acabamento</h4>
        <ul>
          <li>Divisões retas, geométricas ou em curva mudam o desenho final.</li>
          <li>Box braids podem ser com cacho, sem cacho ou com entrelace.</li>
          <li>A espessura da trança acompanha o tamanho da divisão escolhida.</li>
        </ul>
      </div>
    </div>
  `;
}

/* ================= RENDER GERAL ================= */
const gridBoxBraids = document.getElementById('gridBoxBraids');
boxBraids.forEach(t => gridBoxBraids.appendChild(criarCardComTrio(t)));

const gridTecnicas = document.getElementById('gridTecnicas');
tecnicasTranca.forEach(t => gridTecnicas.appendChild(criarCardComTrio(t)));

const gridDivisoes = document.getElementById('gridDivisoes');
divisoes.forEach(d => gridDivisoes.appendChild(criarCardComTrio(d)));

const gridNago = document.getElementById('gridNago');
nagoEstilos.forEach(n => gridNago.appendChild(criarCardComTrio(n)));

renderGuiaUnico();

const gridPenteados = document.getElementById('gridPenteados');
penteados.forEach(p => gridPenteados.appendChild(criarCardComTrio(p)));

const gridServicos = document.getElementById('gridServicos');
servicos.forEach(s => gridServicos.appendChild(criarCardComTrio(s)));

/* ================= CUIDADOS E FAQ ================= */
const listaPos = document.getElementById('listaCuidadoPos');
cuidadosPos.forEach(c => {
  const li = document.createElement('li'); li.textContent = c; listaPos.appendChild(li);
});
const listaAt = document.getElementById('listaCuidadoAtendimento');
cuidadosAtendimento.forEach(c => {
  const li = document.createElement('li'); li.textContent = c; listaAt.appendChild(li);
});

const faqEl = document.getElementById('faq');
faq.forEach(item => {
  const div = document.createElement('div');
  div.className = 'faq-item reveal';
  div.innerHTML = `<button aria-expanded="false">${item.p}<span>+</span></button>
    <div class="resposta"><p>${item.r}</p></div>`;
  div.querySelector('button').onclick = () => {
    const aberto = div.classList.toggle('aberto');
    div.querySelector('span').textContent = aberto ? '−' : '+';
    div.querySelector('button').setAttribute('aria-expanded', aberto);
  };
  faqEl.appendChild(div);
});

/* ================= GALERIA (8 QUADRADINHOS) ================= */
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
    el.onclick = () => abrirModalGaleria(idx);
    galeria.appendChild(el);
  });
  observarReveal();
}
renderGaleria();

/* ================= MODAL ================= */
const modal = document.getElementById('modal');
let indiceAtual = 0;

function abrirModalGaleria(i){
  indiceAtual = i;
  const t = listaAtual[i];
  const src = t.img || 'https://placehold.co/800x1000/E8DCCB/765746?text=Sem+foto';
  abrirModalPersonalizado(src, t.t, t.d, t.cat);
}

function abrirModalPersonalizado(src, titulo, desc, cat){
  document.getElementById('modalImg').src = src;
  document.getElementById('modalImg').alt = titulo;
  document.getElementById('modalTitulo').textContent = titulo;
  document.getElementById('modalDesc').textContent = desc || '';
  document.getElementById('modalCat').textContent = cat || '';
  modal.classList.add('aberto');
  document.body.style.overflow = 'hidden';
}
function fecharModal(){
  modal.classList.remove('aberto');
  document.body.style.overflow = '';
}
function navegar(delta){
  indiceAtual = (indiceAtual + delta + listaAtual.length) % listaAtual.length;
  abrirModalGaleria(indiceAtual);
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

/* ================= CALENDÁRIO ================= */
const calMesEl = document.getElementById('calMes');
const calGridEl = document.getElementById('calGrid');
const diaEscolhidoEl = document.getElementById('diaEscolhidoTexto');
const campoPeriodo = document.getElementById('campoPeriodo');
const periodosEl = document.getElementById('periodos');
const horaLivreEl = document.getElementById('horaLivre');
const usarHoraBtn = document.getElementById('usarHoraLivre');

let mesAtual = new Date(); mesAtual.setDate(1);
let diaSelecionado = null;
let dataSelecionadaObj = null;
let periodoSelecionado = null;

const MESES = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const DIAS_SEMANA = ['D','S','T','Q','Q','S','S'];

function pad2(n){ return String(n).padStart(2,'0'); }
function dataISO(d){ return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`; }
function hojeSemHora(){ const h = new Date(); h.setHours(0,0,0,0); return h; }

function renderCalendario(){
  if (!calGridEl) return;
  calMesEl.textContent = `${MESES[mesAtual.getMonth()]} ${mesAtual.getFullYear()}`;
  calGridEl.innerHTML = '';
  DIAS_SEMANA.forEach(d => {
    const el = document.createElement('div');
    el.className = 'cal-dow';
    el.textContent = d;
    calGridEl.appendChild(el);
  });
  const ano = mesAtual.getFullYear();
  const mes = mesAtual.getMonth();
  const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
  const diasNoMes = new Date(ano, mes + 1, 0).getDate();
  for (let i = 0; i < primeiroDiaSemana; i++) {
    const v = document.createElement('div');
    v.className = 'cal-dia vazio';
    calGridEl.appendChild(v);
  }
  const hoje = hojeSemHora();
  const minimo = new Date(hoje);
  minimo.setDate(minimo.getDate() + AGENDA.antecedenciaMinimaDias);
  for (let dia = 1; dia <= diasNoMes; dia++) {
    const data = new Date(ano, mes, dia);
    const iso = dataISO(data);
    let disponivel = true;
    if (AGENDA.datasBloqueadas.indexOf(iso) !== -1) disponivel = false;
    if (data < minimo) disponivel = false;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cal-dia ' + (disponivel ? 'disponivel' : 'indisponivel');
    btn.textContent = dia;
    if (data.getTime() === hoje.getTime()) btn.classList.add('hoje');
    if (iso === diaSelecionado) btn.classList.add('selecionado');
    if (disponivel) btn.onclick = () => selecionarDia(iso, data);
    else btn.disabled = true;
    calGridEl.appendChild(btn);
  }
}

function selecionarDia(iso, dataObj){
  diaSelecionado = iso;
  dataSelecionadaObj = dataObj;
  periodoSelecionado = null;
  renderCalendario();
  const dataFmt = dataObj.toLocaleDateString('pt-BR', { weekday:'long', day:'2-digit', month:'long', year:'numeric' });
  diaEscolhidoEl.classList.add('visivel');
  diaEscolhidoEl.textContent = 'Dia escolhido: ' + dataFmt;
  campoPeriodo.style.display = 'grid';
  renderPeriodos();
}

function renderPeriodos(){
  periodosEl.innerHTML = '';
  periodoSelecionado = null;
  AGENDA.periodosSugeridos.forEach(p => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'periodo';
    b.textContent = p;
    b.onclick = () => {
      periodoSelecionado = p;
      periodosEl.querySelectorAll('.periodo').forEach(el => el.classList.toggle('selecionado', el === b));
      horaLivreEl.value = '';
    };
    periodosEl.appendChild(b);
  });
}

document.getElementById('calAnterior').onclick = () => {
  mesAtual.setMonth(mesAtual.getMonth() - 1);
  renderCalendario();
};
document.getElementById('calProxima').onclick = () => {
  mesAtual.setMonth(mesAtual.getMonth() + 1);
  renderCalendario();
};
usarHoraBtn.onclick = () => {
  const val = horaLivreEl.value;
  if (!val) return;
  periodoSelecionado = val;
  periodosEl.querySelectorAll('.periodo').forEach(el => el.classList.remove('selecionado'));
};

/* ================= FORMULÁRIO -> WHATSAPP ================= */
document.getElementById('formOrcamento').onsubmit = e => {
  e.preventDefault();
  const nome     = document.getElementById('nome').value.trim();
  const modelo   = document.getElementById('modelo').value;
  const cabelo   = document.getElementById('cabelo').value.trim();
  const material = document.getElementById('material').value.trim();

  let dataTexto = '';
  if (diaSelecionado && dataSelecionadaObj) {
    dataTexto = dataSelecionadaObj.toLocaleDateString('pt-BR', { weekday:'long', day:'2-digit', month:'long', year:'numeric' });
  }

  let msg = `Olá! Sou ${nome}.\n`;
  msg += `Gostaria de agendar um horário para: ${modelo}.\n`;
  if (dataTexto) msg += `Dia de preferência: ${dataTexto}.\n`;
  if (periodoSelecionado) msg += `Período/horário: ${periodoSelecionado}.\n`;
  else if (horaLivreEl && horaLivreEl.value) msg += `Período/horário: ${horaLivreEl.value}.\n`;
  msg += `Cabelo: ${cabelo || '-'}.\n`;
  msg += `Material: ${material || '-'}.\n`;
  msg += `Pode confirmar a disponibilidade?`;

  window.open(`https://wa.me/${CONFIG.telefoneLink}?text=${encodeURIComponent(msg)}`, '_blank');
};

/* ================= HEADER + PROGRESSO + MENU ================= */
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

const menu = document.getElementById('menu');
const toggle = document.getElementById('menuToggle');
toggle.onclick = () => menu.classList.toggle('aberto');
linksMenu.forEach(a => a.onclick = () => menu.classList.remove('aberto'));

observarReveal();
renderCalendario();