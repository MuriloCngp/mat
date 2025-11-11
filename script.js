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
        this.videos = {
            video1: {
                id: 'tdv8MfZHRnE',
                title: '💊 Caso 1: Medicamento Errado',
                description: 'Análise completa do caso Carla Caótica - Como transformar uma situação crítica em oportunidade',
                duration: '02:41',
                level: 'Iniciante'
            },
            video2: {
                id: 'DpD-Cn6dN_E',
                title: '🏥 Caso 2: Diagnóstico Difícil',
                description: 'Análise completa do caso Robson Robótico - Técnicas de comunicação empática',
                duration: '03:11',
                level: 'Intermediário'
            },
            video3: {
                id: 'alCBmhjmTWY',
                title: '💒 Caso 3: Emergência no Casamento',
                description: 'Análise completa do caso Pedro Padrão - Criatividade e proatividade em emergências',
                duration: '03:07',
                level: 'Avançado'
            }
        };
        this.init();
    }

    init() {
        this.carregarVideos();
        this.configurarEventos();
    }

    carregarVideos() {
        const videoCards = document.querySelectorAll('.video-card');
        
        videoCards.forEach((card, index) => {
            const videoKey = `video${index + 1}`;
            const videoData = this.videos[videoKey];
            
            if (videoData && videoData.id) {
                this.atualizarCard(card, videoData);
            }
        });
    }

    atualizarCard(card, videoData) {
        const link = card.querySelector('.video-link');
        const thumbnail = card.querySelector('.video-image');
        const titulo = card.querySelector('.video-info h3');
        const descricao = card.querySelector('.video-info p');
        const duracao = card.querySelector('.video-duration');
        const nivel = card.querySelector('.video-level');

        // Atualizar link do YouTube
        link.href = `https://www.youtube.com/watch?v=${videoData.id}`;
        
        // Atualizar thumbnail (usando a API de thumbnails do YouTube)
        thumbnail.src = `https://img.youtube.com/vi/${videoData.id}/maxresdefault.jpg`;
        thumbnail.alt = videoData.title;
        
        // Atualizar conteúdo
        titulo.textContent = videoData.title;
        descricao.textContent = videoData.description;
        duracao.textContent = videoData.duration;
        nivel.textContent = videoData.level;
    }

    configurarEventos() {
        // Tracking de cliques nos vídeos (opcional)
        document.querySelectorAll('.video-link').forEach(link => {
            link.addEventListener('click', (e) => {
                const videoTitle = e.currentTarget.querySelector('h3').textContent;
                console.log(`Vídeo clicado: ${videoTitle}`);
                
                // Aqui você pode adicionar Google Analytics ou outro tracking
                // gtag('event', 'video_click', { 'video_title': videoTitle });
            });
        });
    }

    // Método para atualizar vídeos dinamicamente
    atualizarVideo(cardIndex, novoVideoData) {
        const videoCards = document.querySelectorAll('.video-card');
        const card = videoCards[cardIndex];
        
        if (card && novoVideoData) {
            this.videos[`video${cardIndex + 1}`] = {
                ...this.videos[`video${cardIndex + 1}`],
                ...novoVideoData
            };
            this.atualizarCard(card, this.videos[`video${cardIndex + 1}`]);
        }
    }

    // Método para adicionar novo vídeo
    adicionarVideo(videoData) {
        const videoKeys = Object.keys(this.videos);
        const novoIndex = videoKeys.length + 1;
        this.videos[`video${novoIndex}`] = videoData;
        
        // Aqui você pode adicionar lógica para criar um novo card dinamicamente
        console.log('Novo vídeo adicionado:', videoData);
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