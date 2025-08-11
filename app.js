// Dados das cestas básicas com especificações exatas
const cestasData = {
  "nova-transporte": {
    nome: "NOVA TRANSPORTE",
    preco: "R$ 248,00",
    produtos: [
      // Lista ajustada de produtos conforme arquivo de composição. As unidades foram padronizadas para letras maiúsculas.
      "02 ARROZ AGULINHA TIPO 1 – 05KG",
      "04 FEIJÃO CARIOCA TIPO 1 – 01KG",
      "04 AÇÚCAR REFINADO – 01KG",
      "04 ÓLEO DE SOJA – 900ML",
      "01 ACHOCOLATADO EM PÓ – 330G",
      "02 BISCOITO – 170G",
      "02 CAFÉ TORRADO E MOÍDO – 500G",
      "02 EXTRATO DE TOMATE – 140G",
      "01 FARINHA DE MANDIOCA – 500G",
      "01 FARINHA DE TRIGO ESPECIAL – 01KG",
      "01 GOIABADA – 300G",
      "02 LEITE EM PÓ INTEGRAL – 200G",
      "01 MACARRÃO ESPAGUETE – 500G",
      "01 MACARRÃO PARAFUSO – 500G",
      "02 SARDINHA EM CONSERVA – 125G",
      "01 EMBALAGEM"
    ]
  },
  "transporte": {
    nome: "TRANSPORTE",
    preco: "R$ 210,00",
    produtos: [
      // Lista ajustada de produtos conforme arquivo de composição
      "02 ARROZ AGULINHA TIPO 1 – 05KG",
      "04 FEIJÃO CARIOCA TIPO 1 – 01KG",
      "04 AÇÚCAR REFINADO – 01KG",
      "04 ÓLEO DE SOJA – 900ML",
      "01 ACHOCOLATADO – 330G",
      "01 BISCOITO – 170G",
      "01 CAFÉ TORRADO E MOÍDO – 500G",
      "01 FARINHA DE MANDIOCA – 500G",
      "01 FARINHA DE TRIGO ESPECIAL – 01KG",
      "01 GOIABADA – 300G",
      "01 LEITE EM PÓ INTEGRAL – 200G",
      "01 MACARRÃO ESPAGUETE – 500G",
      "02 MOLHO DE TOMATE – 300G",
      "01 SAL REFINADO – 01KG",
      "01 SARDINHA EM CONSERVA – 125G",
      "01 TEMPERO – 300G",
      "01 EMBALAGEM"
    ]
  },
  "sorocabana": {
    nome: "SOROCABANA",
    preco: "R$ 155,00",
    produtos: [
      // Lista ajustada de produtos conforme arquivo de composição
      "02 ARROZ AGULINHA TIPO 1 – 05KG",
      "03 FEIJÃO CARIOCA TIPO 1 – 01KG",
      "03 AÇÚCAR REFINADO – 01KG",
      "03 ÓLEO DE SOJA – 900ML",
      "01 BISCOITO – 120G",
      "01 CAFÉ TORRADO E MOÍDO – 500G",
      "01 FARINHA DE MANDIOCA – 500G",
      "01 FARINHA DE TRIGO ESPECIAL – 01KG",
      "01 FUBÁ MIMOSO – 500G",
      "01 MACARRÃO ESPAGUETE – 500G",
      "01 MOLHO DE TOMATE – 300G",
      "01 SAL REFINADO – 01KG",
      "01 EMBALAGEM"
    ]
  },
  "comercial": {
    nome: "COMERCIAL",
    preco: "R$ 140,00",
    produtos: [
      // Lista ajustada de produtos conforme arquivo de composição
      "02 ARROZ AGULINHA TIPO 1 – 05KG",
      "02 FEIJÃO CARIOCA TIPO 1 – 01KG",
      "04 AÇÚCAR REFINADO – 01KG",
      "02 ÓLEO DE SOJA – 900ML",
      "01 BISCOITO – 120G",
      "01 CAFÉ TORRADO E MOÍDO – 500G",
      "01 FARINHA DE TRIGO ESPECIAL – 01KG",
      "01 FUBÁ MIMOSO – 500G",
      "02 MACARRÃO ESPAGUETE – 500g",
      "02 MOLHO DE TOMATE – 300G",
      "01 SAL REFINADO – 01KG",
      "01 EMBALAGEM"
    ]
  },
  "economica": {
    nome: "ECONÔMICA",
    preco: "R$ 100,00",
    produtos: [
      // Lista ajustada de produtos conforme arquivo de composição
      "01 ARROZ AGULINHA TIPO 1 – 05KG",
      "02 FEIJÃO CARIOCA TIPO 1 – 01KG",
      "02 AÇÚCAR REFINADO – 01KG",
      "01 ÓLEO DE SOJA – 900ML",
      "01 BISCOITO – 120G",
      "01 CAFÉ TORRADO E MOÍDO – 500G",
      "01 FARINHA DE MANDIOCA – 500G",
      "01 FARINHA DE TRIGO ESPECIAL – 01KG",
      "01 FUBÁ MIMOSO – 500G",
      "01 LEITE EM PÓ INTEGRAL – 200G",
      "01 MACARRÃO ESPAGUETE – 500G",
      "01 MOLHO DE TOMATE – 300G",
      "01 SAL REFINADO – 01KG",
      "01 EMBALAGEM"
    ]
  },
  "essencial": {
    nome: "ESSENCIAL",
    preco: "R$ 80,00",
    produtos: [
      // Lista ajustada de produtos conforme arquivo de composição
      "01 ARROZ AGULINHA TIPO 1 – 05KG",
      "01 FEIJÃO CARIOCA TIPO 1 – 01KG",
      "01 AÇÚCAR REFINADO – 01KG",
      "01 ÓLEO DE SOJA – 900ML",
      "01 BISCOITO – 120G",
      "01 CAFÉ TORRADO E MOÍDO – 500G",
      "01 FAROFA PRONTA – 180G",
      "01 FUBÁ MIMOSO – 500G",
      "01 MACARRÃO PARAFUSO – 500G",
      "01 MOLHO DE TOMATE – 300G",
      "01 SAL REFINADO – 01KG",
      "01 EMBALAGEM"
    ]
  }
};

// Dados de contato
const contacts = {
  pauloSilas: {
    whatsapp: "5515997572969",
    name: "Paulo Silas Meireles"
  },
  empresa: {
    whatsapp: "551533260763",
    name: "Conquista Cestas Básicas"
  }
};

// Função para obter ícone do produto
function getProductIcon(produto) {
  const item = produto.toLowerCase();
  if (item.includes('arroz')) return 'fas fa-seedling';
  if (item.includes('feijão')) return 'fas fa-circle';
  if (item.includes('açúcar')) return 'fas fa-cube';
  if (item.includes('óleo')) return 'fas fa-tint';
  if (item.includes('café')) return 'fas fa-coffee';
  if (item.includes('leite')) return 'fas fa-glass-whiskey';
  if (item.includes('macarrão')) return 'fas fa-grip-lines';
  if (item.includes('farinha')) return 'fas fa-wheat-alt';
  if (item.includes('biscoito')) return 'fas fa-cookie';
  if (item.includes('sardinha')) return 'fas fa-fish';
  if (item.includes('molho') || item.includes('extrato')) return 'fas fa-jar';
  if (item.includes('sal')) return 'fas fa-salt-shaker';
  if (item.includes('achocolatado')) return 'fas fa-mug-hot';
  if (item.includes('goiabada')) return 'fas fa-apple-alt';
  if (item.includes('fubá')) return 'fas fa-wheat-alt';
  if (item.includes('farofa')) return 'fas fa-bread-slice';
  if (item.includes('tempero')) return 'fas fa-pepper-hot';
  if (item.includes('embalagem')) return 'fas fa-box';
  return 'fas fa-shopping-basket';
}

// Função para abrir modal de detalhes
function openModal(cestaId) {
  console.log('Abrindo modal para cesta:', cestaId);
  const cesta = cestasData[cestaId];
  
  if (!cesta) {
    console.error('Cesta não encontrada:', cestaId);
    return;
  }

  const modal = document.getElementById('modal-detalhes');
  const modalTitulo = document.getElementById('modal-titulo');
  const modalPreco = document.getElementById('modal-preco');
  const produtosList = document.getElementById('produtos-lista');

  if (!modal || !modalTitulo || !modalPreco || !produtosList) {
    console.error('Elementos do modal não encontrados');
    return;
  }

  modalTitulo.textContent = cesta.nome;
  modalPreco.textContent = cesta.preco;

  // Limpar produtos anteriores
  produtosList.innerHTML = '';

  // Adicionar produtos
  cesta.produtos.forEach(produto => {
    const produtoDiv = document.createElement('div');
    produtoDiv.className = 'produto-modal';
    
    const icon = getProductIcon(produto);
    produtoDiv.innerHTML = `
      <i class="${icon}"></i>
      <span>${produto}</span>
    `;
    
    produtosList.appendChild(produtoDiv);
  });

  // Mostrar modal
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  // Atualizar botão de encomendar
  const encomendarBtn = document.getElementById('encomendar-btn');
  if (encomendarBtn) {
    encomendarBtn.onclick = () => {
      const mensagem = `Olá! Gostaria de encomendar a cesta *${cesta.nome}* no valor de ${cesta.preco}. Poderia me fornecer mais informações?`;
      sendWhatsAppMessage(mensagem, contacts.pauloSilas.whatsapp);
      closeModal();
    };
  }
}

// Função para fechar modal
function closeModal() {
  const modal = document.getElementById('modal-detalhes');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// Função para enviar mensagem no WhatsApp
function sendWhatsAppMessage(message = '', phoneNumber = '') {
  const defaultMessage = message || 'Olá! Gostaria de saber mais sobre as cestas básicas da Conquista. Poderia me ajudar?';
  const defaultPhone = phoneNumber || contacts.pauloSilas.whatsapp;
  const whatsappUrl = `https://wa.me/${defaultPhone}?text=${encodeURIComponent(defaultMessage)}`;
  console.log('Abrindo WhatsApp:', whatsappUrl);
  window.open(whatsappUrl, '_blank');
}

// Função para enviar mensagem específica para Paulo Silas
function sendMessageToPauloSilas(message = '') {
  const defaultMessage = message || 'Olá Paulo Silas! Gostaria de saber mais sobre as cestas básicas da Conquista. Poderia me ajudar?';
  sendWhatsAppMessage(defaultMessage, contacts.pauloSilas.whatsapp);
}

// Função para smooth scroll
function smoothScrollTo(targetId) {
  const element = document.getElementById(targetId);
  if (element) {
    const headerHeight = 80;
    const elementPosition = element.offsetTop - headerHeight;
    
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
    
    return true;
  }
  return false;
}

// Função para configurar event listeners dos botões "Ver Detalhes"
function setupDetalhesButtons() {
  console.log('Configurando botões Ver Detalhes...');
  
  // Remover event listeners existentes primeiro
  const existingButtons = document.querySelectorAll('.ver-detalhes');
  existingButtons.forEach(button => {
    button.replaceWith(button.cloneNode(true));
  });
  
  // Configurar novos event listeners
  const verDetalhesButtons = document.querySelectorAll('.ver-detalhes');
  console.log('Botões Ver Detalhes encontrados:', verDetalhesButtons.length);
  
  verDetalhesButtons.forEach((button, index) => {
    console.log(`Configurando botão ${index + 1}`);
    
    button.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      console.log('Clique no botão Ver Detalhes detectado');
      
      const cestaCard = this.closest('.cesta-card');
      if (!cestaCard) {
        console.error('Card da cesta não encontrado');
        return;
      }
      
      const cestaId = cestaCard.getAttribute('data-cesta');
      console.log('ID da cesta:', cestaId);
      
      if (cestaId && cestasData[cestaId]) {
        console.log('Abrindo modal para:', cestaId);
        openModal(cestaId);
      } else {
        console.error('Cesta não encontrada ou ID inválido:', cestaId);
      }
    });
  });
}

// Inicializar aplicação
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM carregado, iniciando aplicação...');
  initializeApp();
});

function initializeApp() {
  console.log('Inicializando aplicação...');

  // Configurar botões Ver Detalhes primeiro
  setupDetalhesButtons();

  // Event listeners para navegação
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.substring(1);
        console.log('Navegando para:', targetId);
        
        const success = smoothScrollTo(targetId);
        if (success) {
          // Atualizar link ativo
          navLinks.forEach(l => l.classList.remove('active'));
          this.classList.add('active');
        }
      }
    });
  });

  // Event listeners para modal
  const modalClose = document.getElementById('modal-close');
  const modal = document.getElementById('modal-detalhes');
  
  if (modalClose) {
    modalClose.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Fechando modal');
      closeModal();
    });
  }
  
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
        console.log('Clicou fora do modal, fechando');
        closeModal();
      }
    });
  }

  // Event listener para tecla ESC
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModal();
    }
  });

  // Event listeners para botões do WhatsApp
  const whatsappFloat = document.getElementById('whatsapp-float');
  if (whatsappFloat) {
    whatsappFloat.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Clicou no WhatsApp flutuante');
      sendMessageToPauloSilas();
    });
  }

  // Botão de personalização
  const personalizarBtn = document.getElementById('personalizar-btn');
  if (personalizarBtn) {
    personalizarBtn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Clicou em personalizar');
      const message = 'Olá Paulo Silas! Gostaria de personalizar uma cesta básica. Poderia me ajudar a montar a cesta ideal para minha necessidade?';
      sendMessageToPauloSilas(message);
    });
  }

  // Botão do consultor Paulo Silas
  const consultorWhatsApp = document.getElementById('consultor-whatsapp');
  if (consultorWhatsApp) {
    consultorWhatsApp.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Clicou no botão do consultor');
      const message = 'Olá Paulo Silas! Vi seu perfil como consultor especializado em cestas básicas. Gostaria de conversar sobre as opções disponíveis!';
      sendMessageToPauloSilas(message);
    });
  }

  // Links de contato do Paulo Silas na seção consultor
  const consultorContacts = document.querySelectorAll('.consultor-contact');
  consultorContacts.forEach(contact => {
    if (contact.classList.contains('whatsapp')) {
      contact.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Clicou no contato WhatsApp do Paulo Silas');
        sendMessageToPauloSilas();
      });
    }
  });

  // Navegação ativa baseada no scroll
  function updateActiveNavLink() {
    const sections = ['home', 'cestas', 'consultor', 'personalizacao', 'contato'];
    const scrollPos = window.scrollY + 100;

    sections.forEach(sectionId => {
      const section = document.getElementById(sectionId);
      const navLink = document.querySelector(`a[href="#${sectionId}"]`);
      
      if (section && navLink) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          navLink.classList.add('active');
        }
      }
    });
  }

  // Scroll listener otimizado
  let scrollTimeout;
  window.addEventListener('scroll', function() {
    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(updateActiveNavLink, 50);
  });

  // Animação de entrada dos elementos
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observar cards das cestas
  const cestaCards = document.querySelectorAll('.cesta-card');
  cestaCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });

  // Observar outros elementos
  const elementsToObserve = [
    '.consultor-card',
    '.personalizacao-card'
  ];

  elementsToObserve.forEach(selector => {
    const element = document.querySelector(selector);
    if (element) {
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(element);
    }
  });

  // Inicializar link ativo
  const homeLink = document.querySelector('a[href="#home"]');
  if (homeLink) {
    homeLink.classList.add('active');
  }

  // Hover effects nos cards
  cestaCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      if (this.style.opacity === '1' || !this.style.opacity) {
        this.style.transform = 'translateY(-8px) scale(1.02)';
      }
    });
    
    card.addEventListener('mouseleave', function() {
      if (this.style.opacity === '1' || !this.style.opacity) {
        this.style.transform = 'translateY(0) scale(1)';
      }
    });
  });

  console.log('Aplicação inicializada com sucesso!');
  console.log('Paulo Silas WhatsApp:', contacts.pauloSilas.whatsapp);
  console.log('Cestas disponíveis:', Object.keys(cestasData));
  
  // Verificar se todos os elementos do modal existem
  const modalElements = [
    'modal-detalhes',
    'modal-titulo', 
    'modal-preco',
    'produtos-lista',
    'modal-close',
    'encomendar-btn'
  ];
  
  modalElements.forEach(id => {
    const element = document.getElementById(id);
    if (!element) {
      console.error(`Elemento do modal não encontrado: ${id}`);
    } else {
      console.log(`✓ Elemento encontrado: ${id}`);
    }
  });
}

// Funções globais para debug
window.debugApp = {
  openModal: openModal,
  closeModal: closeModal,
  sendWhatsApp: sendWhatsAppMessage,
  sendToPauloSilas: sendMessageToPauloSilas,
  scrollTo: smoothScrollTo,
  cestasData: cestasData,
  contacts: contacts,
  setupButtons: setupDetalhesButtons
};