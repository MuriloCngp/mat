// Sistema de Notificações
class Notificacoes {
    constructor() {
        this.container = document.getElementById('toastContainer');
    }

    mostrar(mensagem, tipo = 'info', duracao = 5000) {
        const toast = document.createElement('div');
        toast.className = `toast ${tipo}`;
        toast.innerHTML = `
            <div class="toast-icon">${this.getIcon(tipo)}</div>
            <div class="toast-message">${mensagem}</div>
        `;

        this.container.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 100);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, duracao);

        return toast;
    }

    getIcon(tipo) {
        const icons = {
            success: '✅',
            error: '❌', 
            warning: '⚠️',
            info: 'ℹ️'
        };
        return icons[tipo] || '💡';
    }
}

// Sistema de Tema
class TemaManager {
    constructor() {
        this.temaAtual = localStorage.getItem('meateajudar_tema') || 'light';
        this.init();
    }

    init() {
        this.aplicarTema(this.temaAtual);
        this.configurarEventos();
    }

    aplicarTema(tema) {
        document.documentElement.setAttribute('data-theme', tema);
        localStorage.setItem('meateajudar_tema', tema);
        
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = tema === 'dark' ? '☀️' : '🌙';
        }
    }

    alternarTema() {
        const novoTema = this.temaAtual === 'light' ? 'dark' : 'light';
        this.temaAtual = novoTema;
        this.aplicarTema(novoTema);
        const notificacoes = new Notificacoes();
        notificacoes.mostrar(`Tema ${novoTema === 'dark' ? 'escuro' : 'claro'} ativado`, 'success');
    }

    configurarEventos() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.alternarTema());
        }
    }
}

// Sistema de Anotações
class AnotacoesManager {
    constructor() {
        this.carregarAnotacoes();
    }

    salvar(casoId, texto) {
        const anotacoes = this.obterTodas();
        anotacoes[casoId] = {
            texto: texto,
            data: new Date().toISOString()
        };
        localStorage.setItem('meateajudar_anotacoes', JSON.stringify(anotacoes));
    }

    carregar(casoId) {
        const anotacoes = this.obterTodas();
        return anotacoes[casoId]?.texto || '';
    }

    limpar(casoId) {
        const anotacoes = this.obterTodas();
        delete anotacoes[casoId];
        localStorage.setItem('meateajudar_anotacoes', JSON.stringify(anotacoes));
    }

    obterTodas() {
        try {
            return JSON.parse(localStorage.getItem('meateajudar_anotacoes')) || {};
        } catch {
            return {};
        }
    }

    carregarAnotacoes() {
        const anotacoes = this.obterTodas();
        Object.keys(anotacoes).forEach(casoId => {
            const textarea = document.querySelector(`[onclick="salvarAnotacao(${casoId})"]`)
                ?.closest('.anotacoes-area')
                ?.querySelector('.anotacoes-input');
            if (textarea) {
                textarea.value = anotacoes[casoId].texto;
            }
        });
    }
}

// Sistema de Vídeos do YouTube
class YouTubeManager {
    constructor() {
        this.videoCards = document.querySelectorAll('.video-card');
        this.init();
    }

    init() {
        this.configurarEventos();
    }

    configurarEventos() {
        this.videoCards.forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.video-link')) {
                    // O link já está configurado no HTML, então não precisamos fazer nada
                    console.log('Redirecionando para o YouTube...');
                }
            });
        });
    }

    // Método para atualizar links de vídeos dinamicamente
    atualizarVideo(idDoCard, idDoVideo, titulo, descricao) {
        const videoCard = document.querySelector(`#${idDoCard}`);
        if (videoCard) {
            const link = videoCard.querySelector('.video-link');
            const thumbnail = videoCard.querySelector('.video-image');
            const tituloElement = videoCard.querySelector('.video-info h3');
            const descricaoElement = videoCard.querySelector('.video-info p');
            
            link.href = `https://www.youtube.com/watch?v=${idDoVideo}`;
            thumbnail.src = `https://img.youtube.com/vi/${idDoVideo}/maxresdefault.jpg`;
            tituloElement.textContent = titulo;
            descricaoElement.textContent = descricao;
        }
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    inicializarApp();
});

function inicializarApp() {
    // Inicializar sistemas
    const temaManager = new TemaManager();
    const anotacoesManager = new AnotacoesManager();
    const youtubeManager = new YouTubeManager();
    
    // Configurar navegação
    inicializarNavegacao();
    
    // Mostrar mensagem de boas-vindas
    const notificacoes = new Notificacoes();
    notificacoes.mostrar('Bem-vindo ao Me Ajude a Te Ajudar! 🎯', 'success');
}

// Funções globais para os botões
function salvarAnotacao(casoId) {
    const textarea = document.querySelector(`[onclick="salvarAnotacao(${casoId})"]`)
        .closest('.anotacoes-area')
        .querySelector('.anotacoes-input');
    
    const anotacoesManager = new AnotacoesManager();
    anotacoesManager.salvar(casoId, textarea.value);
    
    const notificacoes = new Notificacoes();
    notificacoes.mostrar('Anotações salvas com sucesso! 💾', 'success');
}

function limparAnotacao(casoId) {
    if (confirm('Tem certeza que deseja limpar suas anotações?')) {
        const textarea = document.querySelector(`[onclick="salvarAnotacao(${casoId})"]`)
            .closest('.anotacoes-area')
            .querySelector('.anotacoes-input');
        
        textarea.value = '';
        
        const anotacoesManager = new AnotacoesManager();
        anotacoesManager.limpar(casoId);
        
        const notificacoes = new Notificacoes();
        notificacoes.mostrar('Anotações limpas! 🗑️', 'info');
    }
}

// Navegação
function inicializarNavegacao() {
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Mobile menu
    document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
        document.querySelector('.mobile-menu').classList.toggle('active');
    });

    // Fechar mobile menu ao clicar em links
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', function() {
            document.querySelector('.mobile-menu').classList.remove('active');
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Inicializar tema
const temaManager = new TemaManager();

// Exemplo de como usar o YouTubeManager para atualizar vídeos dinamicamente:
// const youtubeManager = new YouTubeManager();
// youtubeManager.atualizarVideo(
//     'video-card-1', 
//     'SEU_ID_DO_VIDEO', 
//     'Novo Título do Vídeo', 
//     'Nova descrição do vídeo'
// );