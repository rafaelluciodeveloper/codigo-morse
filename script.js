class MorseCodeSystem {
    constructor() {
        this.morseCode = {
            'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
            'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
            'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
            'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
            'Y': '-.--', 'Z': '--..',
            '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
            '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
            '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.', '!': '-.-.--',
            '/': '-..-.', '(': '-.--.', ')': '-.--.-', '&': '.-...', ':': '---...',
            ';': '-.-.-.', '=': '-...-', '+': '.-.-.', '-': '-....-', '_': '..--.-',
            '"': '.-..-.', '$': '...-..-', '@': '.--.-.', ' ': ' '
        };
        this.audioContext = null;
        this.oscillator = null;
        this.gainNode = null;
        this.isPlaying = false;
        this.isPaused = false;
        this.currentIndex = 0;
        this.morseSequence = '';
        this.timeouts = [];
        this.settings = {
            volume: 0.5,
            speed: 150,
            frequency: 800,
            showDots: true,
            autoPlay: true
        };
        this.initializeElements();
        this.setupEventListeners();
        this.initializeAudio();
    }

    initializeElements() {
        this.elements = {
            textInput: document.getElementById('textInput'),
            convertBtn: document.getElementById('convertBtn'),
            playBtn: document.getElementById('playBtn'),
            pauseBtn: document.getElementById('pauseBtn'),
            stopBtn: document.getElementById('stopBtn'),
            morseDisplay: document.getElementById('morseDisplay'),
            volumeSlider: document.getElementById('volumeSlider'),
            speedSlider: document.getElementById('speedSlider'),
            volumeValue: document.getElementById('volumeValue'),
            speedValue: document.getElementById('speedValue'),
            showDots: document.getElementById('showDots'),
            autoPlay: document.getElementById('autoPlay'),
            statusIndicator: document.getElementById('statusIndicator'),
            statusText: document.getElementById('statusText'),
            currentChar: document.getElementById('currentChar'),
            audioVisualizer: document.getElementById('audioVisualizer'),
            downloadBtn: document.getElementById('downloadBtn')
        };
    }

    setupEventListeners() {
        this.elements.convertBtn.addEventListener('click', () => this.convertText());
        this.elements.playBtn.addEventListener('click', () => this.playMorse());
        this.elements.pauseBtn.addEventListener('click', () => this.pauseMorse());
        this.elements.stopBtn.addEventListener('click', () => this.stopMorse());
        this.elements.downloadBtn.addEventListener('click', () => this.downloadAudio());
        this.elements.volumeSlider.addEventListener('input', (e) => {
            this.settings.volume = e.target.value / 100;
            this.elements.volumeValue.textContent = `${e.target.value}%`;
        });
        this.elements.speedSlider.addEventListener('input', (e) => {
            this.settings.speed = parseInt(e.target.value);
            this.elements.speedValue.textContent = `${e.target.value} WPM`;
        });
        this.elements.showDots.addEventListener('change', (e) => {
            this.settings.showDots = e.target.checked;
            if (this.morseSequence) {
                this.displayMorse(this.morseSequence);
            }
        });
        this.elements.autoPlay.addEventListener('change', (e) => {
            this.settings.autoPlay = e.target.checked;
        });
        this.elements.textInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                this.convertText();
            }
        });
    }

    async initializeAudio() {
        try {
            if (!window.AudioContext && !window.webkitAudioContext) {
                throw new Error('Web Audio API não suportada neste navegador');
            }
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            if (this.audioContext.state === 'suspended') {
                console.log('Contexto de áudio suspenso, aguardando interação do usuário...');
            }
            this.gainNode = this.audioContext.createGain();
            this.gainNode.connect(this.audioContext.destination);
            this.gainNode.gain.value = this.settings.volume;
            console.log('Sistema de áudio inicializado:', {
                state: this.audioContext.state,
                sampleRate: this.audioContext.sampleRate,
                baseLatency: this.audioContext.baseLatency
            });
        } catch (error) {
            console.error('Erro ao inicializar áudio:', error);
            this.showAlert('Erro ao inicializar sistema de áudio: ' + error.message, 'warning');
        }
    }

    convertText() {
        console.log('Função convertText chamada');
        const text = this.elements.textInput.value.trim().toUpperCase();
        console.log('Texto para converter:', text);
        if (!text) {
            this.showAlert('Por favor, digite algum texto para converter', 'warning');
            return;
        }
        this.morseSequence = this.textToMorse(text);
        console.log('Código Morse gerado:', this.morseSequence);
        this.displayMorse(this.morseSequence);
        this.updateButtons();
        if (this.settings.autoPlay && this.morseSequence) {
            setTimeout(() => this.playMorse(), 500);
        }
    }

    textToMorse(text) {
        let morse = '';
        for (let char of text) {
            if (this.morseCode[char]) {
                morse += this.morseCode[char] + ' ';
            } else if (char === ' ') {
                morse += '  ';
            }
        }
        return morse.trim();
    }

    displayMorse(morse) {
        if (!this.settings.showDots) {
            this.elements.morseDisplay.innerHTML = morse;
            return;
        }
        let html = '';
        for (let char of morse) {
            if (char === '.') {
                html += '<span class="morse-char dot">●</span>';
            } else if (char === '-') {
                html += '<span class="morse-char dash">━</span>';
            } else if (char === ' ') {
                html += '<span class="morse-char space">|</span>';
            } else {
                html += char;
            }
        }
        this.elements.morseDisplay.innerHTML = html;
    }

    async playMorse() {
        if (this.isPlaying) return;
        if (!this.morseSequence) {
            this.showAlert('Nenhum código Morse para reproduzir', 'warning');
            return;
        }
        if (this.audioContext.state === 'suspended') {
            await this.audioContext.resume();
        }
        this.isPlaying = true;
        this.isPaused = false;
        this.updateStatus('Reproduzindo', 'playing');
        this.updateButtons();
        const dotDuration = this.getDotDuration();
        const dashDuration = dotDuration * 3;
        const pauseBetweenElements = dotDuration;
        const pauseBetweenLetters = dotDuration * 3;
        const pauseBetweenWords = dotDuration * 7;
        let currentTime = this.audioContext.currentTime;
        let charIndex = 0;
        for (let char of this.morseSequence) {
            if (!this.isPlaying) break;
            if (char === '.') {
                this.scheduleTone(currentTime, dotDuration);
                this.scheduleVisualization(charIndex, '●', dotDuration);
                currentTime += dotDuration + pauseBetweenElements;
            } else if (char === '-') {
                this.scheduleTone(currentTime, dashDuration);
                this.scheduleVisualization(charIndex, '━', dashDuration);
                currentTime += dashDuration + pauseBetweenElements;
            } else if (char === ' ') {
                const isWordSpace = this.morseSequence[charIndex + 1] === ' ';
                const pauseDuration = isWordSpace ? pauseBetweenWords : pauseBetweenLetters;
                currentTime += pauseDuration;
            }
            charIndex++;
        }
        const totalDuration = currentTime - this.audioContext.currentTime;
        setTimeout(() => {
            if (this.isPlaying) {
                this.stopMorse();
            }
        }, totalDuration * 1000);
    }

    scheduleTone(startTime, duration) {
        if (!this.audioContext || !this.gainNode) return;
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(this.gainNode);
        oscillator.frequency.value = this.settings.frequency;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(this.settings.volume, startTime + 0.01);
        gainNode.gain.linearRampToValueAtTime(0, startTime + duration - 0.01);
        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
    }

    scheduleVisualization(charIndex, symbol, duration) {
        const timeout = setTimeout(() => {
            if (this.isPlaying) {
                this.elements.currentChar.textContent = symbol;
                this.createAudioBar();
            }
        }, charIndex * 100);
        this.timeouts.push(timeout);
    }

    createAudioBar() {
        const bar = document.createElement('div');
        bar.className = 'audio-bar';
        bar.style.left = Math.random() * 90 + '%';
        this.elements.audioVisualizer.appendChild(bar);
        setTimeout(() => {
            if (bar.parentNode) {
                bar.parentNode.removeChild(bar);
            }
        }, 500);
    }

    pauseMorse() {
        if (!this.isPlaying) return;
        this.isPaused = true;
        this.isPlaying = false;
        this.updateStatus('Pausado', 'stopped');
        this.updateButtons();
        this.clearTimeouts();
    }

    stopMorse() {
        this.isPlaying = false;
        this.isPaused = false;
        this.currentIndex = 0;
        this.updateStatus('Parado', 'stopped');
        this.updateButtons();
        this.clearTimeouts();
        this.elements.currentChar.textContent = 'Pronto para reproduzir';
    }

    clearTimeouts() {
        this.timeouts.forEach(timeout => clearTimeout(timeout));
        this.timeouts = [];
    }

    updateStatus(text, type) {
        this.elements.statusText.textContent = text;
        this.elements.statusIndicator.className = `status-indicator status-${type}`;
    }

    updateButtons() {
        this.elements.playBtn.disabled = this.isPlaying;
        this.elements.pauseBtn.disabled = !this.isPlaying;
        this.elements.stopBtn.disabled = !this.isPlaying && !this.isPaused;
        this.elements.downloadBtn.disabled = !this.morseSequence;
    }

    getDotDuration() {
        const elementsPerWord = 5 * 4;
        const wordsPerMinute = this.settings.speed;
        const elementsPerSecond = (wordsPerMinute * elementsPerWord) / 60;
        return 1 / elementsPerSecond;
    }

    showAlert(message, type = 'info') {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        alertDiv.style.top = '20px';
        alertDiv.style.right = '20px';
        alertDiv.style.zIndex = '9999';
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.body.appendChild(alertDiv);
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.parentNode.removeChild(alertDiv);
            }
        }, 3000);
    }

    async downloadAudio() {
        if (!this.morseSequence) {
            this.showAlert('Nenhum código Morse para baixar', 'warning');
            return;
        }
        try {
            const dotDuration = this.getDotDuration();
            const dashDuration = dotDuration * 3;
            const pauseBetweenElements = dotDuration;
            const pauseBetweenLetters = dotDuration * 3;
            const pauseBetweenWords = dotDuration * 7;
            
            let totalDuration = 0;
            for (let i = 0; i < this.morseSequence.length; i++) {
                const char = this.morseSequence[i];
                if (char === '.') {
                    totalDuration += dotDuration + pauseBetweenElements;
                } else if (char === '-') {
                    totalDuration += dashDuration + pauseBetweenElements;
                } else if (char === ' ') {
                    const isWordSpace = this.morseSequence[i + 1] === ' ';
                    const pauseDuration = isWordSpace ? pauseBetweenWords : pauseBetweenLetters;
                    totalDuration += pauseDuration;
                }
            }
            
            const sampleRate = 44100;
            const bufferLength = Math.ceil(totalDuration * sampleRate);
            const offlineContext = new OfflineAudioContext(1, bufferLength, sampleRate);
            const gainNode = offlineContext.createGain();
            gainNode.connect(offlineContext.destination);
            gainNode.gain.value = this.settings.volume;
            
            let currentTime = 0;
            for (let i = 0; i < this.morseSequence.length; i++) {
                const char = this.morseSequence[i];
                if (char === '.') {
                    this.createOfflineTone(offlineContext, gainNode, currentTime, dotDuration);
                    currentTime += dotDuration + pauseBetweenElements;
                } else if (char === '-') {
                    this.createOfflineTone(offlineContext, gainNode, currentTime, dashDuration);
                    currentTime += dashDuration + pauseBetweenElements;
                } else if (char === ' ') {
                    const isWordSpace = this.morseSequence[i + 1] === ' ';
                    const pauseDuration = isWordSpace ? pauseBetweenWords : pauseBetweenLetters;
                    currentTime += pauseDuration;
                }
            }
            
            const audioBuffer = await offlineContext.startRendering();
            const wavBlob = this.audioBufferToWav(audioBuffer);
            const url = URL.createObjectURL(wavBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `codigo-morse-${Date.now()}.wav`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            this.showAlert('Áudio baixado com sucesso!', 'success');
        } catch (error) {
            console.error('Erro ao gerar áudio:', error);
            this.showAlert('Erro ao gerar arquivo de áudio', 'danger');
        }
    }

    createOfflineTone(context, gainNode, startTime, duration) {
        try {
            const oscillator = context.createOscillator();
            const oscGain = context.createGain();
            oscillator.connect(oscGain);
            oscGain.connect(gainNode);
            oscillator.frequency.value = this.settings.frequency;
            oscillator.type = 'sine';
            const fadeTime = Math.min(0.01, duration * 0.1);
            oscGain.gain.setValueAtTime(0, startTime);
            oscGain.gain.linearRampToValueAtTime(this.settings.volume, startTime + fadeTime);
            oscGain.gain.linearRampToValueAtTime(0, startTime + duration - fadeTime);
            oscillator.start(startTime);
            oscillator.stop(startTime + duration);
        } catch (error) {
            console.error('Erro ao criar tom offline:', error);
        }
    }

    audioBufferToWav(buffer) {
        const length = buffer.length;
        const arrayBuffer = new ArrayBuffer(44 + length * 2);
        const view = new DataView(arrayBuffer);
        const writeString = (offset, string) => {
            for (let i = 0; i < string.length; i++) {
                view.setUint8(offset + i, string.charCodeAt(i));
            }
        };
        writeString(0, 'RIFF');
        view.setUint32(4, 36 + length * 2, true);
        writeString(8, 'WAVE');
        writeString(12, 'fmt ');
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true);
        view.setUint16(22, 1, true);
        view.setUint32(24, 44100, true);
        view.setUint32(28, 44100 * 2, true);
        view.setUint16(32, 2, true);
        view.setUint16(34, 16, true);
        writeString(36, 'data');
        view.setUint32(40, length * 2, true);
        const channelData = buffer.getChannelData(0);
        let offset = 44;
        for (let i = 0; i < length; i++) {
            const sample = Math.max(-1, Math.min(1, channelData[i]));
            view.setInt16(offset, sample * 0x7FFF, true);
            offset += 2;
        }
        return new Blob([arrayBuffer], { type: 'audio/wav' });
    }
}

function checkBrowserCompatibility() {
    const issues = [];
    if (!window.AudioContext && !window.webkitAudioContext) {
        issues.push('Web Audio API não suportada');
    }
    if (!window.File || !window.FileReader) {
        issues.push('File API não suportada');
    }
    if (!window.OfflineAudioContext) {
        issues.push('OfflineAudioContext não suportado');
    }
    if (issues.length > 0) {
        console.warn('Problemas de compatibilidade detectados:', issues);
        return false;
    }
    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    if (!checkBrowserCompatibility()) {
        alert('Seu navegador pode não suportar todas as funcionalidades. Recomendamos usar Chrome, Firefox ou Safari atualizados.');
    }
    const morseSystem = new MorseCodeSystem();
    const examples = [
        'SOS',
        'HELLO WORLD',
        'CODIGO MORSE',
        '1234567890',
        'TESTE DE AUDIO'
    ];
    const exampleContainer = document.createElement('div');
    exampleContainer.className = 'mt-3';
    exampleContainer.innerHTML = '<h6><i class="fas fa-lightbulb me-2"></i>Exemplos:</h6>';
    examples.forEach(example => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-outline-secondary btn-sm me-2 mb-2';
        btn.textContent = example;
        btn.addEventListener('click', () => {
            document.getElementById('textInput').value = example;
            morseSystem.convertText();
        });
        exampleContainer.appendChild(btn);
    });
    document.querySelector('.card-body').appendChild(exampleContainer);
});

document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('convertBtn').click();
    }
    if (e.code === 'Space' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        const playBtn = document.getElementById('playBtn');
        const pauseBtn = document.getElementById('pauseBtn');
        if (!playBtn.disabled) {
            playBtn.click();
        } else if (!pauseBtn.disabled) {
            pauseBtn.click();
        }
    }
    if (e.key === 'Escape') {
        document.getElementById('stopBtn').click();
    }
});