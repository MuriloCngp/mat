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
        localStorage.setItem('meateajudar_anotações', JSON.stringify(anotacoes));
    }

    carregar(casoId) {
        const anotacoes = this.obterTodas();
        return anotacoes[casoId]?.texto || '';
    }

    limpar(casoId) {
        const anotacoes = this.obterTodas();
        delete anotacoes[casoId];
        localStorage.setItem('meateajudar_anotações', JSON.stringify(anotacoes));
    }

    obterTodas() {
        try {
            return JSON.parse(localStorage.getItem('meateajudar_anotações')) || {};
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

// Sistema de Áudio
class AudioManager {
    constructor() {
        this.audioPlayers = [];
        this.init();
    }

    init() {
        this.carregarPlayers();
        this.configurarEventos();
        this.prepararAudios();
    }

    carregarPlayers() {
        const audioContainers = document.querySelectorAll('.audio-player');
        
        audioContainers.forEach((container, index) => {
            const audioPlayer = {
                container: container,
                audio: container.querySelector('.audio-element'),
                playPauseBtn: container.querySelector('.play-pause'),
                progressBar: container.querySelector('.progress'),
                progressContainer: container.querySelector('.progress-container'),
                durationDisplay: container.querySelector('.audio-duration'),
                volumeBtn: container.querySelector('.volume-btn'),
                volumeSlider: container.querySelector('.volume-slider'),
                isPlaying: false,
                currentTime: 0
            };
            
            this.audioPlayers.push(audioPlayer);
            this.configurarPlayer(audioPlayer, index);
        });
    }

    configurarPlayer(player, index) {
        // Evento play/pause
        player.playPauseBtn.addEventListener('click', () => {
            this.togglePlayPause(player);
        });

        // Evento de progresso
        player.progressContainer.addEventListener('click', (e) => {
            this.setProgress(e, player);
        });

        // Evento de atualização de tempo
        player.audio.addEventListener('timeupdate', () => {
            this.updateProgress(player);
        });

        // Evento de término do áudio
        player.audio.addEventListener('ended', () => {
            this.resetPlayer(player);
        });

        // Evento de volume
        player.volumeSlider.addEventListener('input', (e) => {
            this.setVolume(e, player);
        });

        // Evento de mute/unmute
        player.volumeBtn.addEventListener('click', () => {
            this.toggleMute(player);
        });
    }

    prepararAudios() {
        this.audioPlayers.forEach((player, index) => {
            const casoId = index + 1;
            player.audio.addEventListener('loadedmetadata', () => {
                const duration = this.formatTime(player.audio.duration);
                player.durationDisplay.textContent = duration;
            });
            
            // Verificar se o áudio carregou
            player.audio.addEventListener('canplaythrough', () => {
                console.log(`Áudio do caso ${casoId} carregado com sucesso`);
            });
            
            player.audio.addEventListener('error', (e) => {
                console.error(`Erro ao carregar áudio do caso ${casoId}:`, e);
                const notificacoes = new Notificacoes();
                notificacoes.mostrar(`Erro ao carregar áudio do caso ${casoId}. Verifique se o arquivo existe.`, 'error');
            });
        });
    }

    togglePlayPause(player) {
        if (player.audio.src === '') {
            const notificacoes = new Notificacoes();
            notificacoes.mostrar('Áudio não disponível', 'warning');
            return;
        }

        if (player.isPlaying) {
            player.audio.pause();
            player.playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        } else {
            player.audio.play();
            player.playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        }
        player.isPlaying = !player.isPlaying;
    }

    updateProgress(player) {
        const { duration, currentTime } = player.audio;
        const progressPercent = (currentTime / duration) * 100;
        player.progressBar.style.width = `${progressPercent}%`;
        player.durationDisplay.textContent = this.formatTime(currentTime);
    }

    setProgress(e, player) {
        const width = player.progressContainer.clientWidth;
        const clickX = e.offsetX;
        const duration = player.audio.duration;
        
        player.audio.currentTime = (clickX / width) * duration;
    }

    setVolume(e, player) {
        const volume = e.target.value / 100;
        player.audio.volume = volume;
        
        // Atualizar ícone do volume
        if (volume === 0) {
            player.volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        } else if (volume < 0.5) {
            player.volumeBtn.innerHTML = '<i class="fas fa-volume-down"></i>';
        } else {
            player.volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        }
    }

    toggleMute(player) {
        player.audio.muted = !player.audio.muted;
        
        if (player.audio.muted) {
            player.volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        } else {
            const volume = player.audio.volume;
            if (volume === 0) {
                player.volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            } else if (volume < 0.5) {
                player.volumeBtn.innerHTML = '<i class="fas fa-volume-down"></i>';
            } else {
                player.volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            }
        }
    }

    resetPlayer(player) {
        player.audio.currentTime = 0;
        player.playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        player.isPlaying = false;
        player.progressBar.style.width = '0%';
        player.durationDisplay.textContent = '00:00';
    }

    formatTime(seconds) {
        if (isNaN(seconds)) return '00:00';
        
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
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
    const audioManager = new AudioManager();
    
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