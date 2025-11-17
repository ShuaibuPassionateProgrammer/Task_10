class TextGenerator {
    constructor() {
        this.words = [
            'innovation', 'technology', 'creative', 'digital', 'future', 'solution', 
            'design', 'development', 'strategy', 'growth', 'success', 'vision',
            'transform', 'inspire', 'achieve', 'collaborate', 'excel', 'pioneer',
            'dynamic', 'responsive', 'intuitive', 'seamless', 'powerful', 'efficient',
            'modern', 'minimal', 'elegant', 'sophisticated', 'premium', 'quality',
            'reliable', 'secure', 'fast', 'flexible', 'scalable', 'robust',
            'interface', 'experience', 'platform', 'framework', 'architecture', 'system',
            'algorithm', 'data', 'analytics', 'insights', 'intelligence', 'learning',
            'cloud', 'mobile', 'web', 'application', 'software', 'hardware',
            'network', 'security', 'privacy', 'encryption', 'authentication', 'authorization',
            'database', 'storage', 'server', 'client', 'protocol', 'standard',
            'methodology', 'process', 'workflow', 'automation', 'optimization', 'performance'
        ];

        this.sentenceTemplates = [
            "The {adjective} {noun} {verb} through the {adjective} {noun}.",
            "{Adjective} {noun} can {verb} with {adjective} {noun}.",
            "We {verb} {adjective} {noun} for {adjective} {noun}.",
            "The {noun} {verb} {adverb} in the {adjective} {noun}.",
            "{Adjective} {noun} {verb} to create {adjective} {noun}.",
            "Our {noun} helps you {verb} {adjective} {noun}.",
            "The {adjective} {noun} {verb} with incredible {noun}.",
            "{Adjective} {noun} {verb} through innovative {noun}.",
            "We {verb} {adjective} {noun} using advanced {noun}.",
            "The {noun} transforms into {adjective} {noun} {adverb}."
        ];

        this.adjectives = [
            'innovative', 'digital', 'creative', 'modern', 'advanced', 'intelligent',
            'powerful', 'efficient', 'reliable', 'secure', 'flexible', 'scalable',
            'dynamic', 'responsive', 'intuitive', 'seamless', 'sophisticated', 'elegant',
            'minimal', 'clean', 'bold', 'vibrant', 'professional', 'premium'
        ];

        this.nouns = [
            'solution', 'technology', 'system', 'platform', 'framework', 'architecture',
            'interface', 'experience', 'design', 'development', 'strategy', 'growth',
            'innovation', 'transformation', 'collaboration', 'excellence', 'success',
            'performance', 'quality', 'reliability', 'security', 'efficiency', 'flexibility'
        ];

        this.verbs = [
            'transforms', 'innovates', 'creates', 'develops', 'designs', 'builds',
            'enhances', 'optimizes', 'streamlines', 'automates', 'secures', 'protects',
            'connects', 'integrates', 'collaborates', 'accelerates', 'empowers', 'enables'
        ];

        this.adverbs = [
            'effortlessly', 'seamlessly', 'efficiently', 'securely', 'reliably',
            'intelligently', 'dynamically', 'responsively', 'intuitively', 'powerfully'
        ];

        this.loremWords = [
            'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur',
            'adipiscing', 'elit', 'sed', 'do', 'eiusmod', 'tempor',
            'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna',
            'aliqua', 'enim', 'minim', 'veniam', 'quis', 'nostrud',
            'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip',
            'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute',
            'irure', 'dolor', 'reprehenderit', 'voluptate', 'velit',
            'esse', 'cillum', 'dolore', 'eu', 'fugiat', 'nulla',
            'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat',
            'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
            'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'
        ];

        this.initializeElements();
        this.setupEventListeners();
        this.loadHistory();
        this.updateControlVisibility();
    }

    initializeElements() {
        this.generatorType = document.getElementById('generator-type');
        this.wordCount = document.getElementById('word-count');
        this.sentenceCount = document.getElementById('sentence-count');
        this.paragraphCount = document.getElementById('paragraph-count');
        this.generateBtn = document.getElementById('generate-btn');
        this.copyBtn = document.getElementById('copy-btn');
        this.clearBtn = document.getElementById('clear-btn');
        this.speakBtn = document.getElementById('speak-btn');
        this.downloadBtn = document.getElementById('download-btn');
        this.clearHistoryBtn = document.getElementById('clear-history');
        this.outputText = document.getElementById('output-text');
        this.wordCountDisplay = document.getElementById('word-count-display');
        this.charCountDisplay = document.getElementById('char-count-display');
        this.historyList = document.getElementById('history-list');
        
        // Control visibility groups
        this.wordCountControl = document.getElementById('word-count-control');
        this.sentenceCountControl = document.getElementById('sentence-count-control');
        this.paragraphCountControl = document.getElementById('paragraph-count-control');
    }

    setupEventListeners() {
        this.generateBtn.addEventListener('click', () => this.generateText());
        this.copyBtn.addEventListener('click', () => this.copyToClipboard());
        this.clearBtn.addEventListener('click', () => this.clearOutput());
        this.speakBtn.addEventListener('click', () => this.speakText());
        this.downloadBtn.addEventListener('click', () => this.downloadText());
        this.clearHistoryBtn.addEventListener('click', () => this.clearHistory());
        
        this.generatorType.addEventListener('change', () => this.updateControlVisibility());
        
        // Allow editing of output text
        this.outputText.addEventListener('input', () => this.updateStats());
        this.outputText.addEventListener('focus', () => {
            if (this.outputText.textContent === 'Your generated text will appear here...') {
                this.outputText.textContent = '';
            }
        });
    }

    updateControlVisibility() {
        const type = this.generatorType.value;
        
        // Hide all controls first
        this.wordCountControl.style.display = 'none';
        this.sentenceCountControl.style.display = 'none';
        this.paragraphCountControl.style.display = 'none';
        
        // Show relevant controls based on selection
        switch(type) {
            case 'word':
                this.wordCountControl.style.display = 'flex';
                break;
            case 'sentence':
                this.sentenceCountControl.style.display = 'flex';
                break;
            case 'paragraph':
            case 'lorem':
                this.paragraphCountControl.style.display = 'flex';
                break;
        }
    }

    generateText() {
        const type = this.generatorType.value;
        let generatedText = '';

        switch(type) {
            case 'word':
                generatedText = this.generateWords(parseInt(this.wordCount.value));
                break;
            case 'sentence':
                generatedText = this.generateSentences(parseInt(this.sentenceCount.value));
                break;
            case 'paragraph':
                generatedText = this.generateParagraphs(parseInt(this.paragraphCount.value));
                break;
            case 'lorem':
                generatedText = this.generateLoremIpsum(parseInt(this.paragraphCount.value));
                break;
        }

        this.displayText(generatedText);
        this.addToHistory(generatedText, type);
    }

    generateWords(count) {
        const words = [];
        for (let i = 0; i < count; i++) {
            const randomWord = this.words[Math.floor(Math.random() * this.words.length)];
            words.push(randomWord);
        }
        return words.join(' ');
    }

    generateSentences(count) {
        const sentences = [];
        for (let i = 0; i < count; i++) {
            const template = this.sentenceTemplates[Math.floor(Math.random() * this.sentenceTemplates.length)];
            const sentence = this.fillTemplate(template);
            sentences.push(sentence);
        }
        return sentences.join(' ');
    }

    generateParagraphs(count) {
        const paragraphs = [];
        for (let i = 0; i < count; i++) {
            const sentenceCount = 3 + Math.floor(Math.random() * 4); // 3-6 sentences per paragraph
            const paragraph = this.generateSentences(sentenceCount);
            paragraphs.push(paragraph);
        }
        return paragraphs.join('\n\n');
    }

    generateLoremIpsum(count) {
        const paragraphs = [];
        for (let i = 0; i < count; i++) {
            const sentenceCount = 3 + Math.floor(Math.random() * 4);
            const paragraph = this.generateLoremParagraph(sentenceCount);
            paragraphs.push(paragraph);
        }
        return paragraphs.join('\n\n');
    }

    generateLoremParagraph(sentenceCount) {
        const sentences = [];
        for (let i = 0; i < sentenceCount; i++) {
            const wordCount = 5 + Math.floor(Math.random() * 10);
            const words = [];
            for (let j = 0; j < wordCount; j++) {
                const word = this.loremWords[Math.floor(Math.random() * this.loremWords.length)];
                words.push(word);
            }
            const sentence = words.join(' ') + '.';
            sentences.push(sentence.charAt(0).toUpperCase() + sentence.slice(1));
        }
        return sentences.join(' ');
    }

    fillTemplate(template) {
        return template
            .replace(/{adjective}/g, () => this.getRandomElement(this.adjectives))
            .replace(/{Adjective}/g, () => this.capitalizeFirst(this.getRandomElement(this.adjectives)))
            .replace(/{noun}/g, () => this.getRandomElement(this.nouns))
            .replace(/{Noun}/g, () => this.capitalizeFirst(this.getRandomElement(this.nouns)))
            .replace(/{verb}/g, () => this.getRandomElement(this.verbs))
            .replace(/{adverb}/g, () => this.getRandomElement(this.adverbs));
    }

    getRandomElement(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    capitalizeFirst(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    displayText(text) {
        this.outputText.textContent = text;
        this.outputText.classList.add('updated');
        setTimeout(() => this.outputText.classList.remove('updated'), 500);
        this.updateStats();
    }

    updateStats() {
        const text = this.outputText.textContent;
        const wordCount = text.split(/\s+/).filter(word => word.length > 0).length;
        const charCount = text.length;

        this.wordCountDisplay.textContent = `Words: ${wordCount}`;
        this.charCountDisplay.textContent = `Characters: ${charCount}`;
    }

    async copyToClipboard() {
        try {
            await navigator.clipboard.writeText(this.outputText.textContent);
            this.showNotification('Text copied to clipboard!');
        } catch (err) {
            console.error('Failed to copy text: ', err);
            this.showNotification('Failed to copy text');
        }
    }

    clearOutput() {
        this.outputText.textContent = 'Your generated text will appear here...';
        this.updateStats();
    }

    speakText() {
        const text = this.outputText.textContent;
        if ('speechSynthesis' in window && text) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.8;
            utterance.pitch = 1;
            utterance.volume = 1;
            window.speechSynthesis.speak(utterance);
        } else {
            this.showNotification('Text-to-speech not supported in this browser');
        }
    }

    downloadText() {
        const text = this.outputText.textContent;
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'generated-text.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.showNotification('Text downloaded successfully!');
    }

    addToHistory(text, type) {
        const history = this.getHistory();
        const historyItem = {
            text: text,
            type: type,
            timestamp: new Date().toLocaleString(),
            preview: text.substring(0, 50) + (text.length > 50 ? '...' : '')
        };

        history.unshift(historyItem);
        if (history.length > 10) {
            history.pop();
        }

        localStorage.setItem('textGeneratorHistory', JSON.stringify(history));
        this.renderHistory();
    }

    getHistory() {
        const history = localStorage.getItem('textGeneratorHistory');
        return history ? JSON.parse(history) : [];
    }

    renderHistory() {
        const history = this.getHistory();
        this.historyList.innerHTML = '';

        if (history.length === 0) {
            this.historyList.innerHTML = '<div class="history-item">No history yet</div>';
            return;
        }

        history.forEach((item, index) => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <div class="timestamp">${item.timestamp} (${item.type})</div>
                <div class="preview">${item.preview}</div>
            `;
            historyItem.addEventListener('click', () => {
                this.displayText(item.text);
                this.showNotification('Text loaded from history');
            });
            this.historyList.appendChild(historyItem);
        });
    }

    clearHistory() {
        localStorage.removeItem('textGeneratorHistory');
        this.renderHistory();
        this.showNotification('History cleared');
    }

    loadHistory() {
        this.renderHistory();
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--accent1);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 1000;
            font-weight: 600;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Theme switching functionality
function changeTheme(theme) {
    document.body.className = '';
    
    if (theme === 'palette1') {
        document.body.classList.add('theme-palette1');
    } else if (theme === 'palette2') {
        document.body.classList.add('theme-palette2');
    } else if (theme === 'palette3') {
        document.body.classList.add('theme-palette3');
    }
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize text generator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const textGenerator = new TextGenerator();
    
    // Set default theme
    changeTheme('palette1');
});