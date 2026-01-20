let peixes = [];
let socket = null;
let socketToken = '';

// Carregar peixes salvos
function carregarPeixes() {
    const saved = localStorage.getItem('peixes');
    if (saved) {
        peixes = JSON.parse(saved);
        peixes.forEach(peixe => renderizarPeixe(peixe));
        atualizarContador();
    }
    
    // Carregar token salvo
    const savedToken = localStorage.getItem('socketToken');
    if (savedToken) {
        document.getElementById('socketToken').value = savedToken;
    }
}

// Salvar peixes
function salvarPeixes() {
    localStorage.setItem('peixes', JSON.stringify(peixes));
    atualizarContador();
}

// Atualizar contador
function atualizarContador() {
    const contador = document.getElementById('contador');
    if (contador) {
        contador.textContent = peixes.length;
    }
}

// Conectar ao Streamlabs Socket API
function conectarStreamlabs() {
    const tokenInput = document.getElementById('socketToken');
    const token = tokenInput.value.trim();
    
    if (!token) {
        alert('❌ Digite seu Socket API Token do Streamlabs!\n\n1. Vá em: https://streamlabs.com/dashboard#/settings/api-settings\n2. Copie o "Socket API Token"\n3. Cole aqui');
        return;
    }
    
    socketToken = token;
    localStorage.setItem('socketToken', token);
    
    // Desconectar anterior se existir
    if (socket) {
        socket.disconnect();
    }
    
    // Conectar ao Streamlabs Socket com token na URL
    socket = io(`https://sockets.streamlabs.com?token=${socketToken}`, {
        transports: ['websocket']
    });
    
    socket.on('connect', () => {
        console.log('✅ Conectado ao Streamlabs Socket API');
        document.getElementById('status').textContent = '✅ Conectado e escutando subs!';
        document.getElementById('status').className = 'conectado';
        mostrarNotificacao('✅ Conectado! Aguardando subs...');
    });
    
    socket.on('disconnect', () => {
        console.log('⚠️ Desconectado do Streamlabs');
        document.getElementById('status').textContent = '❌ Desconectado';
        document.getElementById('status').className = '';
    });
    
    socket.on('error', (error) => {
        console.error('❌ Erro na conexão:', error);
        document.getElementById('status').textContent = '❌ Erro na conexão';
        document.getElementById('status').className = '';
        alert('❌ Erro ao conectar! Verifique se o token está correto.');
    });
    
    // EVENTO PRINCIPAL - Detecta todos os eventos
    socket.on('event', (eventData) => {
        console.log('📡 Evento recebido:', eventData);
        
        if (!eventData) return;
        
        // Detectar eventos da TWITCH
        if (eventData.for === 'twitch_account') {
            
            // SUBSCRIPTION (nova sub ou resub)
            if (eventData.type === 'subscription') {
                const messages = eventData.message || [];
                
                messages.forEach(msg => {
                    const username = msg.name || 'Subscriber';
                    const months = msg.months || 1;
                    const subType = msg.sub_type || 'sub'; // 'sub' ou 'resub'
                    
                    console.log(`🎉 ${subType === 'resub' ? 'RESUB' : 'SUB'} detectada: ${username} (${months} meses)`);
                    adicionarPeixe(username, username);
                    
                    if (subType === 'resub') {
                        mostrarNotificacao(`🎉 ${username} renovou a sub! (${months} meses)`);
                    } else {
                        mostrarNotificacao(`🎉 ${username} deu sub! Novo peixe!`);
                    }
                });
            }
            
            // Você pode adicionar outros eventos aqui se quiser:
            // - follow: eventData.type === 'follow'
            // - bits: eventData.type === 'bits'
            // - host: eventData.type === 'host'
        }
    });
}

// Adicionar peixe manualmente
function adicionarManual() {
    const input = document.getElementById('manualUsername');
    const username = input.value.trim();

    if (!username) {
        alert('Digite um nome de usuário!');
        return;
    }

    adicionarPeixe(username, username);
    input.value = '';
    mostrarNotificacao(`✅ ${username} adicionado!`);
}

// Mostrar notificação temporária
function mostrarNotificacao(mensagem) {
    const notif = document.createElement('div');
    notif.className = 'notificacao';
    notif.textContent = mensagem;
    document.body.appendChild(notif);
    
    setTimeout(() => notif.classList.add('show'), 100);
    setTimeout(() => {
        notif.classList.remove('show');
        setTimeout(() => notif.remove(), 500);
    }, 5000);
}

// Adicionar peixe
function adicionarPeixe(username, displayName) {
    const peixe = {
        id: Date.now() + Math.random(),
        username: username.toLowerCase(),
        displayName: displayName || username,
        avatar: `https://unavatar.io/twitch/${username}`,
        x: Math.random() * 520,
        y: Math.random() * 320,
        timestamp: Date.now()
    };

    peixes.push(peixe);
    salvarPeixes();
    renderizarPeixe(peixe);

    // Animação de entrada
    setTimeout(() => {
        const el = document.getElementById(`peixe-${peixe.id}`);
        if (el) el.style.transform = 'scale(1)';
    }, 100);
}

// Renderizar peixe na tela
function renderizarPeixe(peixe) {
const container = document.getElementById('peixes');

const div = document.createElement('div');
div.className = 'peixe';
div.id = `peixe-${peixe.id}`;
div.style.left = peixe.x + 'px';
div.style.top = peixe.y + 'px';
div.style.transform = 'scale(0)';

div.innerHTML = `
    <img src="${peixe.avatar}" 
         alt="${peixe.displayName}" 
         class="peixe-avatar"
         onerror="this.src='https://static-cdn.jtvnw.net/user-default-pictures-uv/cdd517fe-def4-11e9-948e-784f43822e80-profile_image-300x300.png'">
    <div class="peixe-nome">${peixe.displayName}</div>
`;

container.appendChild(div);

// Animação de natação
nadarPeixe(div, peixe.id);
}

// Fazer peixe nadar
function nadarPeixe(elemento, id) {
const nadar = () => {
    if (!document.getElementById(`peixe-${id}`)) return;
    
    const newX = Math.random() * 520;
    const newY = Math.random() * 320;
    const duration = 3 + Math.random() * 4;
    
    elemento.style.transition = `all ${duration}s ease-in-out`;
    elemento.style.left = newX + 'px';
    elemento.style.top = newY + 'px';
    
    const currentX = parseFloat(elemento.style.left) || 0;
    if (newX < currentX) {
        elemento.style.transform = 'scaleX(-1) scale(1)';
    } else {
        elemento.style.transform = 'scaleX(1) scale(1)';
    }
    
    setTimeout(nadar, duration * 1000);
};

nadar();
}

// Testar com peixe fake
function testarPeixe() {
const nomes = ['Gaules', 'Alanzoka', 'Loud_Coringa', 'YoDa', 'Nobru', 'BrttOficial'];
const nome = nomes[Math.floor(Math.random() * nomes.length)];
adicionarPeixe(nome, nome);
}

// Limpar aquário
function limparAquario() {
    if (confirm('Limpar todos os peixes?')) {
        peixes = [];
        localStorage.removeItem('peixes');
        document.getElementById('peixes').innerHTML = '';
        atualizarContador();
    }
}

// Conectar automaticamente ao carregar (se houver token salvo)
window.addEventListener('load', () => {
    carregarPeixes();
    
    const savedToken = localStorage.getItem('socketToken');
    if (savedToken && typeof io !== 'undefined') {
        // Auto-conectar após 2 segundos
        setTimeout(() => {
            if (confirm('Conectar automaticamente ao Streamlabs?')) {
                conectarStreamlabs();
            }
        }, 2000);
    }
});