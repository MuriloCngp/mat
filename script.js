// Dados do jogo com os casos reais
const jogoData = {
    atendimentos: [
        {
            id: 1,
            titulo: "Carla - Caótica",
            situacao: "Cliente recebeu medicamento errado e está revoltado",
            dificuldade: "easy",
            transcricao: `Cliente: Alô?! Vocês estão de BRINCADEIRA comigo?! Acabei de abrir a caixa do meu medicamento e veio TUDO ERRADO!

Carla: Boa tarde, senhor. Qual o seu nome completo e CPF?

Cliente: Carlos Alberto Mendes, CPF 123.456.789-00! Vocês mandaram anticoncepcional no lugar do meu remédio de pressão! EU SOU HOMEM! Eu poderia ter tomado isso sem olhar!

Carla: Entendo sua insatisfação. Vou precisar do número do pedido para verificar.

Cliente: Número do pedido?! Tá na caixa, espera... PED-98472. Isso é um absurdo! Eu tomo esse remédio TODO DIA, tá acabando e vocês mandam ANTICONCEPCIONAL?!

Carla: Hm, sim, tô vendo aqui. Realmente houve uma divergência no sistema. Isso foi um erro do centro de distribuição.

Cliente: EU SEI QUE FOI ERRO! Eu quero saber como vocês vão resolver AGORA!

Carla: Bem, o procedimento padrão é você devolver o produto incorreto pelos Correios usando o código de postagem que vou te passar, e aí reabrimos um novo pedido.

Cliente: CORREIOS?! Você quer que EU vá nos Correios resolver o erro de VOCÊS?! E o meu remédio que tá acabando?!

Carla: É o procedimento, senhor. O novo pedido leva de 7 a 10 dias úteis após a postagem.

Cliente: 7 A 10 DIAS?! Você tá maluca?! Meu remédio acaba EM TRÊS DIAS! Eu vou ficar sem medicamento por causa da incompetência de vocês?!

Carla: Compreendo, mas infelizmente não posso acelerar o prazo do centro de distribuição. Você pode tentar comprar em uma farmácia física e depois pedir reembolso.

Cliente: REEMBOLSO?! Eu PAGO o plano justamente pra NÃO ter que desembolsar! Isso é um absurdo!

Carla: Lamento pelo transtorno, senhor. Vou te passar o código de postagem: BR4829476283BR. Anota aí.

Cliente: Eu não acredito nisso...

Carla: Você anotou o código? Preciso confirmar.

Cliente: ANOTEI!

Carla: Ok. Mais alguma coisa que eu possa ajudar?

Cliente: (desliga irritado)`
        },
        {
            id: 2,
            titulo: "Robson - Robótico", 
            situacao: "Cliente precisa agendar sessões de quimioterapia após diagnóstico recente",
            dificuldade: "medium",
            transcricao: `Cliente: Oi, bom dia... Eu acabei de receber o diagnóstico de câncer e preciso começar o tratamento urgente. Meu médico pediu pra eu ligar aqui pra agendar as sessões de quimioterapia que o plano cobre. Vocês podem me ajudar?

Robson: Bom dia. Número da apólice?

Cliente: É... deixa eu ver aqui... (voz tremendo) É 847392-5. Desculpa, ainda estou meio em choque com tudo isso...

Robson: Certo. Qual o procedimento?

Cliente: Quimioterapia... o médico falou que são 6 sessões inicialmente. Eu tô muito nervosa, é a primeira vez que passo por isso...

Robson: Entendi. Você tem o código do procedimento? Preciso do código TUSS.

Cliente: Código? Eu... não sei... tenho só o pedido médico aqui. Você consegue ver pelo pedido?

Robson: Sem o código fica difícil. Dá uma olhada no papel se tem um número tipo 123456789.

Cliente: (silêncio) Tá... tem um número aqui... 3.01.04.15-0... é esse?

Robson: Sim. Agora preciso verificar a cobertura. pausa longa Tá aqui. Seu plano cobre até 10 sessões por ano. Mais alguma coisa?

Cliente: Mas... como eu faço pra agendar? Eu posso escolher a clínica? Quanto tempo demora a autorização? Porque o médico falou que é urgente...

Robson: Você precisa entrar no aplicativo, escolher a clínica credenciada e solicitar autorização. Demora até 3 dias úteis. Algo mais?

Cliente: (voz embargada) Mas eu não entendo nada desse aplicativo... vocês não podem fazer isso pra mim? Eu realmente não tô conseguindo pensar direito agora...

Robson: A solicitação precisa ser feita pelo app ou presencialmente. Tem um tutorial no site. Posso te ajudar com mais alguma coisa?

Cliente: N-não... obrigada...

Robson: Ok. Tenha um bom dia. desliga`
        },
        {
            id: 3,
            titulo: "Pedro - Padrão",
            situacao: "Cliente ligando no dia do casamento porque o carro quebrou a caminho da cerimônia", 
            dificuldade: "hard",
            transcricao: `Cliente: Alô?! Por favor, preciso de ajuda URGENTE!

Pedro: Boa tarde, seguro auto, Pedro falando. CPF por favor?

Cliente: (voz nervosa) 123.456.789-00. Olha, meu carro quebrou aqui na Marginal e eu tô indo pro MEU CASAMENTO! A cerimônia é daqui 40 minutos!

Pedro: Entendi. Qual o modelo do veículo e a placa?

Cliente: Civic, placa ABC-1234. Você não entendeu, EU VOU CASAR DAQUI A POUCO! Minha noiva tá me ligando desesperada, os convidados já estão chegando!

Pedro: Sim senhor, vou acionar o guincho. Qual o endereço exato?

Cliente: Marginal Pinheiros, altura do km 18, pista expressa. Mas o guincho demora quanto tempo?! Eu PRECISO chegar lá!

Pedro: O prazo médio é de 40 a 60 minutos dependendo do trânsito.

Cliente: 40 A 60 MINUTOS?! Cara, eu vou perder meu casamento! Não tem como ser mais rápido?! É uma emergência!

Pedro: Infelizmente esse é o prazo padrão, senhor. Vou registrar como prioridade.

Cliente: Prioridade?! Eu tô de TERNO aqui na beira da Marginal! (voz embargada) Eu não acredito que isso tá acontecendo... o dia mais importante da minha vida...

Pedro: Compreendo a situação. Vou enviar o guincho mais próximo. Mais alguma coisa?

Cliente: Mais alguma coisa?! Eu... eu não sei o que fazer... minha noiva vai achar que eu desisti...

Pedro: O senhor vai receber um SMS com o código de acionamento e pode acompanhar o guincho pelo app. Protocolo número 847392.

Cliente: Tá... tá bom... (voz derrotada)

Pedro: Certo. Aguarde na lateral da via. Tenha um bom dia.

Cliente: Bom dia... desliga devastado`
        }
    ]
};

// Estado da aplicação
const appState = {
    analisesSalvas: JSON.parse(localStorage.getItem('meateajudar_analises')) || [],
    temaEscuro: localStorage.getItem('meateajudar_tema') === 'dark'
};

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

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    inicializarApp();
});

function inicializarApp() {
    inicializarFormularios();
    inicializarNavegacao();
    carregarAnalisesSalvas();
    
    const notificacoes = new Notificacoes();
    notificacoes.mostrar('Bem-vindo ao Me A Te Ajudar! Analise os 3 casos reais 🎮', 'success');
}

// Gerenciar formulários de análise
function inicializarFormularios() {
    // Formulário do atendimento 1
    document.getElementById('analiseForm1').addEventListener('submit', function(e) {
        e.preventDefault();
        salvarAnalise(1, this);
    });

    // Formulário do atendimento 2
    document.getElementById('analiseForm2').addEventListener('submit', function(e) {
        e.preventDefault();
        salvarAnalise(2, this);
    });

    // Formulário do atendimento 3  
    document.getElementById('analiseForm3').addEventListener('submit', function(e) {
        e.preventDefault();
        salvarAnalise(3, this);
    });
}

function salvarAnalise(atendimentoId, formulario) {
    const formData = new FormData(formulario);
    const analise = {
        id: Date.now(),
        atendimentoId: atendimentoId,
        data: new Date().toISOString(),
        titulo: jogoData.atendimentos.find(a => a.id === atendimentoId).titulo,
        situacao: jogoData.atendimentos.find(a => a.id === atendimentoId).situacao,
        respostas: {}
    };

    // Coletar todas as respostas
    formData.forEach((valor, chave) => {
        analise.respostas[chave] = valor;
    });

    // Adicionar à lista de análises
    appState.analisesSalvas.push(analise);
    localStorage.setItem('meateajudar_analises', JSON.stringify(appState.analisesSalvas));

    // Limpar formulário
    formulario.reset();

    // Atualizar lista
    carregarAnalisesSalvas();

    const notificacoes = new Notificacoes();
    notificacoes.mostrar('Análise salva com sucesso! 💡', 'success');
}

function carregarAnalisesSalvas() {
    const container = document.getElementById('analisesSalvas');
    
    if (appState.analisesSalvas.length === 0) {
        container.innerHTML = '<p class="empty-state">Você ainda não salvou nenhuma análise. Escolha um caso acima e comece a praticar!</p>';
        return;
    }

    container.innerHTML = appState.analisesSalvas.map(analise => `
        <div class="analise-card">
            <div class="analise-header">
                <div>
                    <div class="analise-title">${analise.titulo}</div>
                    <div class="analise-situacao">${analise.situacao}</div>
                    <div class="analise-date">Salvo em: ${new Date(analise.data).toLocaleDateString('pt-BR')} às ${new Date(analise.data).toLocaleTimeString('pt-BR')}</div>
                </div>
            </div>
            <div class="analise-content">
                ${Object.entries(analise.respostas).map(([pergunta, resposta]) => `
                    <div style="margin-bottom: var(--spacing-md);">
                        <strong>${getTituloPergunta(pergunta)}</strong>
                        <p style="margin-top: var(--spacing-xs); color: var(--cinza-600); white-space: pre-wrap;">${resposta}</p>
                    </div>
                `).join('')}
            </div>
            <div class="analise-actions">
                <button class="cta-button secondary" onclick="scrollParaAtendimento(${analise.atendimentoId})">Ver Caso Novamente</button>
                <button class="cta-button logout-btn" onclick="excluirAnalise(${analise.id})">Excluir Análise</button>
            </div>
        </div>
    `).join('');
}

function getTituloPergunta(chave) {
    const perguntas = {
        '1. QUAIS PILARES DE ATENDIMENTO FORAM IGNORADOS? (5 pontos)': '🎯 Pilares Ignorados',
        '2. DÊ DICAS PRÁTICAS: Como poderia ter agido diferente? (4 pontos)': '💡 Dicas Práticas', 
        '3. JUSTIFIQUE: Por que essas mudanças transformariam a experiência? (3 pontos)': '📝 Justificativa'
    };
    return perguntas[chave] || chave;
}

function scrollParaAtendimento(atendimentoId) {
    const elemento = document.getElementById(`analiseForm${atendimentoId}`);
    if (elemento) {
        elemento.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function excluirAnalise(analiseId) {
    if (confirm('Tem certeza que deseja excluir esta análise?')) {
        appState.analisesSalvas = appState.analisesSalvas.filter(a => a.id !== analiseId);
        localStorage.setItem('meateajudar_analises', JSON.stringify(appState.analisesSalvas));
        carregarAnalisesSalvas();
        const notificacoes = new Notificacoes();
        notificacoes.mostrar('Análise excluída', 'info');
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
                target.scrollIntoView({ behavior: 'smooth' });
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
}

// Sistema de Tema (simplificado)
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

// Inicializar tema
const temaManager = new TemaManager();

// Exportar funções globais
window.scrollParaAtendimento = scrollParaAtendimento;
window.excluirAnalise = excluirAnalise;