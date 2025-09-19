# Sistema de Código Morse

Um sistema completo em JavaScript e HTML com Bootstrap para converter texto em código Morse com reprodução sonora e visualização.

## 🚀 Funcionalidades

- **Conversão de Texto**: Converte qualquer texto para código Morse
- **Reprodução Sonora**: Toca o código Morse com tons reais
- **Download de Áudio**: Baixa o código Morse como arquivo WAV
- **Visualização**: Mostra pontos (●) e traços (━) coloridos
- **Controles de Velocidade**: Ajuste de 50 a 300 WPM (Palavras por Minuto)
- **Controle de Volume**: Ajuste de 0 a 100%
- **Controles de Reprodução**: Play, Pause e Stop
- **Visualizador de Áudio**: Barras animadas durante a reprodução
- **Atalhos de Teclado**: Controles rápidos via teclado
- **Exemplos Prontos**: Botões com textos de exemplo

## 🎯 Como Usar

1. **Digite o texto** na área de entrada
2. **Clique em "Converter"** ou pressione `Ctrl + Enter`
3. **Ajuste a velocidade** e volume conforme necessário
4. **Clique em "Reproduzir"** ou pressione `Espaço`
5. **Use os controles** para pausar ou parar
6. **Clique em "Baixar Áudio"** para salvar como arquivo WAV

## ⌨️ Atalhos de Teclado

- `Ctrl + Enter`: Converter texto
- `Espaço`: Play/Pause
- `Escape`: Parar reprodução

## 🎵 Controles de Áudio

- **Volume**: 0-100% (padrão: 50%)
- **Velocidade**: 50-300 WPM (padrão: 150 WPM)
- **Frequência**: 800 Hz (padrão)

## 📊 Código Morse Suportado

O sistema suporta:
- **Letras**: A-Z
- **Números**: 0-9
- **Pontuação**: . , ? ! : ; ( ) / + - = @
- **Espaços**: Entre palavras e letras

## 🎨 Interface

- **Design Responsivo**: Funciona em desktop e mobile
- **Tema Escuro**: Visualizador com tema escuro
- **Cores Distintivas**: 
  - Pontos (●) em amarelo
  - Traços (━) em laranja
  - Espaços (|) em cinza
- **Indicadores Visuais**: Status de reprodução com animações

## 🔧 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos e animações
- **Bootstrap 5**: Framework responsivo
- **JavaScript ES6+**: Lógica da aplicação
- **Web Audio API**: Geração de sons
- **Font Awesome**: Ícones

## 📱 Compatibilidade

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Dispositivos móveis

## 🚀 Como Executar

1. Abra o arquivo `index.html` em qualquer navegador moderno
2. Não é necessário servidor web
3. Funciona offline após carregar

## 🎯 Exemplos de Uso

- **SOS**: `... --- ...`
- **HELLO**: `.... . .-.. .-.. ---`
- **WORLD**: `.-- --- .-. .-.. -..`
- **123**: `.---- ..--- ...--`

## ⚙️ Configurações Avançadas

- **Auto Play**: Reproduz automaticamente após conversão
- **Mostrar Símbolos**: Exibe pontos e traços visuais
- **Pausa Inteligente**: Diferentes durações para letras e palavras

## 🎵 Sobre WPM (Words Per Minute)

- **50 WPM**: Muito lento (iniciantes)
- **150 WPM**: Velocidade padrão
- **300 WPM**: Muito rápido (experts)

O sistema calcula automaticamente as durações dos tons baseado na velocidade selecionada.

## 📝 Notas Técnicas

- Usa Web Audio API para geração de tons puros
- Implementa fade in/out suave nos tons
- Suporte a pausa e retomada
- Visualização em tempo real
- Controle preciso de timing
- **Download de áudio**: Gera arquivos WAV usando OfflineAudioContext
- **Interface responsiva**: Funciona em desktop e mobile
- **Código limpo**: JavaScript ES6+ com classes e módulos

---

**Desenvolvido com ❤️ em JavaScript puro**
