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

/* =====================================================================
   AGENDA — livre por padrão; a confirmação é feita pelo WhatsApp
   ---------------------------------------------------------------------
   antecedenciaMinimaDias: 0 = pode escolher hoje; 1 = a partir de amanhã
   periodosSugeridos: botões rápidos (Manhã/Tarde/Noite) — cliente também
                      pode digitar um horário exato
   datasBloqueadas: opcional — datas específicas sem atendimento
   ===================================================================== */
const AGENDA = {
  antecedenciaMinimaDias: 0,
  periodosSugeridos: ["Manhã", "Tarde", "Noite"],
  datasBloqueadas: [
    // "2025-12-25",
    // "2026-01-01"
  ]
};

/* ================= APLICAR CONFIG NA PÁGINA ================= */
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

/* ================= DADOS: SERVIÇOS ================= */
const servicos = [
  {
    t: "Nagô",
    d: "Tranças feitas próximas ao couro cabeludo, acompanhando as divisões e o desenho escolhido. Uma opção versátil que permite diferentes composições, desde modelos mais simples até desenhos personalizados.",
    ind: "Para quem busca um penteado com tranças embutidas e diferentes possibilidades de desenho.",
    i: "❋"
  },
  {
    t: "Tranças Boxeadoras",
    d: "Duas tranças embutidas que acompanham o formato da cabeça, criando um visual marcante e prático. Uma escolha versátil para o dia a dia, atividades e ocasiões especiais.",
    i: "⋈"
  },
  {
    t: "Tranças Laterais",
    d: "Penteados que exploram o direcionamento das tranças para uma das laterais da cabeça. Podem apresentar diferentes divisões e composições, criando um visual delicado ou mais destacado.",
    i: "↔"
  },
  {
    t: "Twist",
    d: "Uma técnica de entrelaçamento de mechas que cria um efeito torcido. É uma alternativa para quem deseja experimentar diferentes texturas e estilos de penteado.",
    i: "🌀"
  },
  {
    t: "Trança Tiara",
    d: "Uma trança trabalhada na parte superior da cabeça, formando um efeito semelhante ao de uma tiara. Uma opção delicada que pode complementar penteados soltos ou presos.",
    i: "◯"
  },
  {
    t: "Tranças com Pontas Cacheadas",
    d: "Uma composição que une tranças na raiz e comprimento com pontas soltas e modeladas em cachos. O resultado combina diferentes texturas e cria um acabamento mais elaborado.",
    i: "≈"
  },
  {
    t: "Penteados e Finalizações",
    d: "Modelagens e finalizações para valorizar os cabelos em diferentes ocasiões. As possibilidades podem incluir cachos, babyliss e composições com tranças.",
    i: "✦"
  }
];

/* ================= DADOS: PORTFÓLIO ================= */
const trabalhos = [
  {
    img: "fotos/trabalho01.jpg",
    t: "Tranças embutidas",
    cat: "Nagô",
    d: "Tranças embutidas com divisões alinhadas, diferentes direções e acabamento com pontas soltas."
  },
  {
    img: "fotos/trabalho02.jpg",
    t: "Trança tiara",
    cat: "Tiara",
    d: "Penteado com trança tiara e modelagem delicada."
  },
  {
    img: "fotos/trabalho03.jpg",
    t: "Nagô com divisões tradicionais",
    cat: "Nagô",
    d: "Nagô com divisões tradicionais e acabamento caprichado."
  }
];

/* ================= DADOS: CUIDADOS ================= */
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

/* ================= DADOS: FAQ ================= */
const faq = [
  {
    p: "Preciso agendar com antecedência?",
    r: "Sim. O atendimento é realizado mediante agendamento. Entre em contato para consultar os horários disponíveis."
  },
  {
    p: "Como posso saber o valor do penteado que desejo?",
    r: "Os valores iniciais estão disponíveis na seção de serviços. Para receber um orçamento mais preciso, envie uma mensagem informando o modelo desejado e, se possível, uma foto de referência."
  },
  {
    p: "Posso levar uma referência de penteado?",
    r: "Sim! Você pode enviar uma imagem ou apresentar uma referência do estilo que gostaria de fazer. Assim, podemos conversar sobre as possibilidades de execução."
  },
  {
    p: "Quanto tempo demora para fazer uma trança?",
    r: "O tempo varia conforme o modelo, a quantidade de divisões, o comprimento e o volume dos cabelos. A previsão pode ser informada durante o agendamento."
  },
  {
    p: "Preciso levar algum material?",
    r: "Essa informação será confirmada no momento do agendamento, de acordo com o penteado escolhido."
  },
  {
    p: "Onde são realizados os atendimentos?",
    r: `Os atendimentos acontecem em ${CONFIG.cidade} — ${CONFIG.estado}, bairro ${CONFIG.bairro}. Entre em contato para receber as informações completas.`
  }
];

/* ================= RENDER: SERVIÇOS ================= */
const gridServicos = document.getElementById('gridServicos');
servicos.forEach(s => {
  const el = document.createElement('div');
  el.className = 'servico-card reveal';
  el.innerHTML = `
    <div class="icone">${s.i}</div>
    <h3>${s.t}</h3>
    <p>${s.d}</p>
    ${s.ind ? `<div class="indicacao"><strong>Indicação:</strong> ${s.ind}</div>` : ''}
    <div class="valor">
      <span>A partir de</span>
      <span>R$ [VALOR]</span>
    </div>
  `;
  gridServicos.appendChild(el);
});

/* ================= RENDER: CUIDADOS ================= */
const listaPos = document.getElementById('listaCuidadoPos');
cuidadosPos.forEach(c => {
  const li = document.createElement('li');
  li.textContent = c;
  listaPos.appendChild(li);
});

const listaAt = document.getElementById('listaCuidadoAtendimento');
cuidadosAtendimento.forEach(c => {
  const li = document.createElement('li');
  li.textContent = c;
  listaAt.appendChild(li);
});

/* ================= RENDER: FAQ ================= */
const faqEl = document.getElementById('faq');
faq.forEach(item => {
  const div = document.createElement('div');
  div.className = 'faq-item reveal';
  div.innerHTML = `
    <button aria-expanded="false">${item.p}<span>+</span></button>
    <div class="resposta"><p>${item.r}</p></div>
  `;
  div.querySelector('button').onclick = () => {
    const aberto = div.classList.toggle('aberto');
    div.querySelector('span').textContent = aberto ? '−' : '+';
    div.querySelector('button').setAttribute('aria-expanded', aberto);
  };
  faqEl.appendChild(div);
});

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

/* ================= MODAL GALERIA ================= */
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

/* ================= CALENDÁRIO EMBUTIDO NO FORMULÁRIO ================= */
const calMesEl       = document.getElementById('calMes');
const calGridEl      = document.getElementById('calGrid');
const diaEscolhidoEl = document.getElementById('diaEscolhidoTexto');
const campoPeriodo   = document.getElementById('campoPeriodo');
const periodosEl     = document.getElementById('periodos');
const horaSugerida   = document.getElementById('horaSugerida');
const horaLivreEl    = document.getElementById('horaLivre');
const usarHoraBtn    = document.getElementById('usarHoraLivre');

let mesAtual = new Date();
mesAtual.setDate(1);
let diaSelecionado = null;      // "AAAA-MM-DD"
let dataSelecionadaObj = null;
let periodoSelecionado = null;  // ex.: "Manhã", "14:30"

const MESES = [
  'Janeiro','Fevereiro','Março','Abril','Maio','Junho',
  'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'
];
const DIAS_SEMANA = ['D','S','T','Q','Q','S','S'];

function pad2(n){ return String(n).padStart(2,'0'); }
function dataISO(d){ return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`; }
function hojeSemHora(){
  const h = new Date();
  h.setHours(0,0,0,0);
  return h;
}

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

    if (disponivel) {
      btn.onclick = () => selecionarDia(iso, data);
    } else {
      btn.disabled = true;
    }

    calGridEl.appendChild(btn);
  }
}

function selecionarDia(iso, dataObj){
  diaSelecionado = iso;
  dataSelecionadaObj = dataObj;
  periodoSelecionado = null;

  renderCalendario();

  const dataFmt = dataObj.toLocaleDateString('pt-BR', {
    weekday:'long', day:'2-digit', month:'long', year:'numeric'
  });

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
      periodosEl.querySelectorAll('.periodo').forEach(el => {
        el.classList.toggle('selecionado', el === b);
      });
      horaLivreEl.value = '';
    };
    periodosEl.appendChild(b);
  });

  // Sugestão de horário exato livre
  horaSugerida.textContent = '';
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
    dataTexto = dataSelecionadaObj.toLocaleDateString('pt-BR', {
      weekday:'long', day:'2-digit', month:'long', year:'numeric'
    });
  }

  let msg = `Olá! Sou ${nome}.\n`;
  msg += `Gostaria de agendar um horário para: ${modelo}.\n`;
  if (dataTexto) msg += `Dia de preferência: ${dataTexto}.\n`;
  if (periodoSelecionado) msg += `Período/horário: ${periodoSelecionado}.\n`;
  else if (horaLivreEl && horaLivreEl.value) msg += `Período/horário: ${horaLivreEl.value}.\n`;
  msg += `Cabelo: ${cabelo || '-'}.\n`;
  msg += `Material: ${material || '-'}.\n`;
  msg += `Pode confirmar a disponibilidade?`;

  window.open(
    `https://wa.me/${CONFIG.telefoneLink}?text=${encodeURIComponent(msg)}`,
    '_blank'
  );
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
linksMenu.forEach(a => a.onclick = () => menu.classList.remove('aberto'));

/* ================= INICIALIZAR ================= */
observarReveal();
renderCalendario();