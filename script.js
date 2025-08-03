// Inicializa o tsParticles para fundo animado
tsParticles.load("tsparticles", {
  fpsLimit: 60,
  particles: {
    number: { value: 60 },
    color: { value: "#00aaff" },
    shape: { type: "circle" },
    opacity: { value: 0.75 },
    size: { value: 3 },
    move: { enable: true, speed: 1.2 },
    links: {
      enable: true,
      distance: 160,
      color: "#00aaff",
      opacity: 0.4,
      width: 1
    }
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "grab" },
      onClick: { enable: true, mode: "push" }
    },
    modes: {
      grab: { distance: 220, links: { opacity: 1 } },
      push: { quantity: 4 }
    }
  }
});

// Elementos da interface
const activateBtn = document.getElementById('activateBtn');
const destinationInput = document.getElementById('destinationInput');
const portalView = document.getElementById('portalView');
const beepSound = document.getElementById('beep');
const activationSound = document.getElementById('activation');
const portalHum = document.getElementById('portal-hum');
const otherSideScreen = document.getElementById('otherSideScreen');
const closeOtherSideBtn = document.getElementById('closeOtherSide');

// Validação: coordenadas do tipo Alpha-07-1995
function validateCoordinates(input) {
  const regex = /^Alpha-07-\d{4}$/i;
  return regex.test(input);
}

// Voz automática usando API do navegador
function speak(text) {
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'pt-BR';
  utterance.pitch = 1;
  utterance.rate = 1;
  synth.speak(utterance);
}

// Ativar o portal
function activatePortal() {
  const coords = destinationInput.value.trim();

  if (!coords) {
    alert('Por favor, insira as coordenadas.');
    return;
  }

  if (!validateCoordinates(coords)) {
    alert('Formato inválido! Use o formato: Alpha-07-1995');
    return;
  }

  // Extrair o ano e determinar se é passado ou futuro
  const year = parseInt(coords.split('-')[2], 10);
  const currentYear = new Date().getFullYear();
  const contexto = year < currentYear ? 'passado' : 'futuro';

  // Fala a coordenada
  speak(`Alpha 07, ${year}. ${contexto}.`);

  // Desativa botões e campo
  activateBtn.disabled = true;
  destinationInput.disabled = true;

  // Toca som inicial
  beepSound.currentTime = 0;
  beepSound.play();

  // Inicia animação do portal
  portalView.classList.remove('portal-active');
  void portalView.offsetWidth;
  portalView.classList.add('portal-active');

  // Apaga imagem atual
  setTimeout(() => {
    portalView.style.transition = 'opacity 1.8s ease, clip-path 1.8s ease';
    portalView.style.opacity = '0';
    portalView.style.clipPath = 'circle(0% at 50% 50%)';
  }, 800);

  // Troca para imagem de portal aberto e toca som
  setTimeout(() => {
    portalView.src = 'assets/2.AVIF';
    portalView.style.clipPath = 'circle(75% at 50% 50%)';
    portalView.style.opacity = '1';

    activationSound.currentTime = 0;
    activationSound.play();

    portalHum.currentTime = 0;
    portalHum.volume = 0.4;
    portalHum.play();
  }, 2600);

  // Exibe tela do outro lado com imagem do passado ou futuro
  setTimeout(() => {
    const otherSideImage = otherSideScreen.querySelector('img');
    if (year < currentYear) {
      otherSideImage.src = 'assets/passado.jpg';
    } else {
      otherSideImage.src = 'assets/futuro1.AVIF';
    }

    otherSideScreen.classList.add('visible');
    destinationInput.value = '';
  }, 4200);

  alert(`Portal ativado para o destino: ${coords}`);
}

// Fecha o portal
function closeOtherSide() {
  portalHum.pause();
  otherSideScreen.classList.remove('visible');

  setTimeout(() => {
    portalView.style.transition = '';
    portalView.style.clipPath = '';
    portalView.style.opacity = '1';
    portalView.src = 'assets/Stargate.AVIF';

    activateBtn.disabled = false;
    destinationInput.disabled = false;
    destinationInput.focus();
  }, 1000);
}

// Eventos
activateBtn.addEventListener('click', activatePortal);
closeOtherSideBtn.addEventListener('click', closeOtherSide);

// Atalho: Enter ativa o portal
destinationInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    activatePortal();
  }
});


document.getElementById('verProjetoBtn').addEventListener('click', () => {
  document.getElementById('projetoMaquina').classList.remove('hidden');
  document.getElementById('audioProjeto').play();
});

document.getElementById('voltarBtn').addEventListener('click', () => {
  document.getElementById('projetoMaquina').classList.add('hidden');
  document.getElementById('audioProjeto').pause();
  document.getElementById('audioProjeto').currentTime = 0;
});



// Botão: Ver Projeto
document.getElementById('verProjetoBtn').addEventListener('click', () => {
  document.getElementById('projetoMaquina').classList.remove('hidden');

  // Narração automática com SpeechSynthesis
  const texto = "Este é um projeto para criar uma Máquina do Tempo real. Os materiais necessários são: um núcleo quântico de fase, três bobinas de túnel espacial, dois estabilizadores de plasma, quatro chips temporais de sétima dimensão e uma estrutura de titânio modular. O custo estimado é de dois milhões e meio de reais. O tempo de construção é de aproximadamente dois anos com uma equipe especializada. Equipe de Especialistas Necessária,Físico Teórico Especialista em Relatividade e Física Quântica,Engenheiro Quântico Manipulação de estados quânticos e matéria exótica,Engenheiro Nuclear Fonte de energia de alta potência,Engenheiro Mecatrônico Estrutura física e automação,Engenheiro de Software e Controle do sistema e navegação temporal,Cientista de Materiais e Desenvolvimento de ligas resistentes,Engenheiro Espacial e Projeto estrutural para ambientes extremos,Matemático Aplicado em Cálculos de trajetórias no espaço-tempo,Especialista em Segurança Temporal e Prevenção de paradoxos";

  const utterance = new SpeechSynthesisUtterance(texto);
  utterance.lang = 'pt-BR'; // Voz em português
  utterance.rate = 1;       // Velocidade normal
  utterance.pitch = 1;      // Tom normal

  speechSynthesis.cancel(); // Para evitar sobreposição
  speechSynthesis.speak(utterance);
});

// Botão: Voltar
document.getElementById('voltarBtn').addEventListener('click', () => {
  document.getElementById('projetoMaquina').classList.add('hidden');
  speechSynthesis.cancel(); // Para parar a fala se ainda estiver ocorrendo
});
