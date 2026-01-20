# 🐠 Aquário de Subs da Twitch

Aquário interativo para OBS que adiciona automaticamente um peixe com a foto de perfil de cada pessoa que der sub na live!

## 🎯 Funcionalidades

- ✅ Detecta **subs, resubs e gift subs** automaticamente via **Streamlabs**
- ✅ Adiciona foto de perfil da Twitch como peixe
- ✅ Peixes nadam aleatoriamente pelo aquário
- ✅ Sistema salva os peixes automaticamente
- ✅ Notificações visuais quando alguém dá sub
- ✅ Modo manual para adicionar peixes

## 📋 Como usar no OBS

### 1. Configurar o Streamlabs

**IMPORTANTE**: Você precisa ter uma conta no Streamlabs conectada à sua Twitch

1. Faça login no Streamlabs: https://streamlabs.com
2. Conecte sua conta Twitch (se ainda não conectou)
3. Vá em: **Settings → API Settings**
   - Link direto: https://streamlabs.com/dashboard#/settings/api-settings
4. Copie o **"Socket API Token"** (algo como: `eyJhbGciOi...`)
5. Guarde esse token com segurança

**Nota**: Este token permite receber eventos em tempo real da sua stream

### 2. Adicionar como Browser Source no OBS

1. No OBS, clique com botão direito em **Sources** (Fontes)
2. Adicione **Browser Source** (Fonte do Navegador)
3. Configure:
   - **URL**: Caminho completo do arquivo `HTML Artifact.html`
     - Exemplo: `file:///C:/Users/seu-usuario/Downloads/pauloAquaticoAquario/HTML Artifact.html`
   - **Width**: 600
   - **Height**: 400
   - ✅ Marque "Shutdown source when not visible"
   - ✅ Marque "Refresh browser when scene becomes active"

### 3. Conectar ao Streamlabs

1. Abra o arquivo HTML em um navegador normal (Chrome, Firefox, etc.)
2. No painel **"Streamlabs Socket"**:
   - Cole o **Socket API Token** que você copiou
   - Clique em **"🔌 Conectar Streamlabs"**
   - Aguarde a mensagem "✅ Conectado e escutando subs!"

3. **Configuração salva automaticamente!** Na próxima vez conecta sozinho

### 4. Ocultar o painel de configuração no OBS

Adicione um filtro CSS no Browser Source do OBS:

```css
#config { display: none; }
```

Ou adicione no arquivo `style.css`:

```css
#config {
    display: none !important;
}
```

## 🎮 Botões de Controle

- **🔌 Conectar Streamlabs**: Conecta ao Streamlabs Socket API
- **➕ Adicionar Peixe**: Adiciona peixe manualmente (útil para testar)
- **🧪 Testar Peixe**: Adiciona um peixe teste aleatório
- **🗑️ Limpar Aquário**: Remove todos os peixes

## 🔧 Como funciona

1. **Streamlabs** recebe eventos de sub da Twitch
2. Via **Socket API**, o aquário recebe notificação em tempo real
3. Automaticamente busca a foto de perfil do Twitch
4. Adiciona o peixe nadando no aquário

## ⚙️ Eventos detectados

- `subscription`: Nova subscription
- `resub`: Renovação de subscription  
- Todos os eventos vêm do Streamlabs

## 💡 Dicas

1. **Teste antes da live**: Use "➕ Adicionar Peixe" manualmente
2. **Streamlabs obrigatório**: Precisa ter Streamlabs conectado à Twitch
3. **Token seguro**: Não compartilhe seu Socket API Token
4. **Performance**: Suporta centenas de peixes sem lag

## 🐛 Resolução de Problemas

### "Token inválido"
- Copie o token completo do Streamlabs (é bem longo!)
- Verifique se copiou de: Settings → API Settings → Socket API Token
- Certifique-se que o Streamlabs está conectado à Twitch

### Não está detectando subs
- Confirme que aparece "✅ Conectado e escutando subs!"
- Teste dando uma sub teste (ou peça para alguém testar)
- Verifique se o Streamlabs está online
- Abra F12 no navegador e veja se há erros no console

### Fotos não carregam
- Algumas fotos podem demorar a carregar
- Se falhar, mostra a foto padrão da Twitch
- Verifique sua conexão com internet

## 🆚 Por que Streamlabs e não API direta?

- ✅ **Mais fácil**: Só precisa de 1 token, sem OAuth complexo
- ✅ **Funciona 100%**: Socket API é estável e confiável
- ✅ **Tempo real**: Recebe eventos instantaneamente
- ✅ **Sem servidor**: Roda direto no navegador
- ✅ **Suporte completo**: Subs, resubs, gifts, tudo funciona

## 🎨 Personalização

Você pode ajustar no `style.css`:
- Tamanho do aquário: `#aquario { width: ... height: ... }`
- Cor da água: Ajuste o `background` em `#aquario`
- Tamanho dos peixes: `.peixe-avatar { width: ... height: ... }`

## 📦 Tecnologias

- **Streamlabs Socket API**: Detecção de eventos de sub
- **Socket.IO**: Comunicação WebSocket em tempo real
- **JavaScript**: Lógica de detecção e animação
- **CSS**: Estilização e animações
- **LocalStorage**: Salvar peixes e configurações

## 🤝 Créditos

Desenvolvido para streamers da Twitch que querem mais interação com o público!

---

**🎮 Boas lives!** 🐠
