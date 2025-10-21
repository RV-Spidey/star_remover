// DOM elements
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const removeStarsBtn = document.getElementById('removeStars');
const copyTextBtn = document.getElementById('copyText');
const clearInputBtn = document.getElementById('clearInput');
const clearOutputBtn = document.getElementById('clearOutput');
const originalLengthSpan = document.getElementById('originalLength');
const cleanedLengthSpan = document.getElementById('cleanedLength');
const starsRemovedSpan = document.getElementById('starsRemoved');

// Function to remove ** characters from text
function removeStars(text) {
    if (!text) return '';
    
    // Count the number of ** characters before removal
    const starsCount = (text.match(/\*\*/g) || []).length;
    
    // Remove all ** characters
    const cleanedText = text.replace(/\*\*/g, '');
    
    return {
        cleanedText: cleanedText,
        starsRemoved: starsCount
    };
}

// Function to update statistics
function updateStats(originalText, cleanedText, starsRemoved) {
    originalLengthSpan.textContent = originalText.length;
    cleanedLengthSpan.textContent = cleanedText.length;
    starsRemovedSpan.textContent = starsRemoved;
}

// Function to copy text to clipboard
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        
        // Visual feedback
        copyTextBtn.textContent = 'Copied!';
        copyTextBtn.classList.add('success');
        
        setTimeout(() => {
            copyTextBtn.textContent = 'Copy to Clipboard';
            copyTextBtn.classList.remove('success');
        }, 2000);
        
    } catch (err) {
        console.error('Failed to copy text: ', err);
        
        // Fallback for older browsers
        outputText.select();
        document.execCommand('copy');
        
        copyTextBtn.textContent = 'Copied!';
        copyTextBtn.classList.add('success');
        
        setTimeout(() => {
            copyTextBtn.textContent = 'Copy to Clipboard';
            copyTextBtn.classList.remove('success');
        }, 2000);
    }
}

// Event listeners
removeStarsBtn.addEventListener('click', () => {
    const input = inputText.value;
    
    if (!input.trim()) {
        alert('Please enter some text to process.');
        return;
    }
    
    const result = removeStars(input);
    outputText.value = result.cleanedText;
    updateStats(input, result.cleanedText, result.starsRemoved);
    
    // Enable copy button if there's output
    if (result.cleanedText) {
        copyTextBtn.disabled = false;
    }
});

copyTextBtn.addEventListener('click', () => {
    const textToCopy = outputText.value;
    
    if (!textToCopy.trim()) {
        alert('No text to copy. Please process some text first.');
        return;
    }
    
    copyToClipboard(textToCopy);
});

// Clear input button
clearInputBtn.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('Clear input button clicked');
    
    inputText.value = '';
    inputText.focus();
    
    // Also clear output and reset stats
    outputText.value = '';
    updateStats('', '', 0);
    copyTextBtn.disabled = true;
    
    console.log('Input cleared successfully');
});

// Clear output button
clearOutputBtn.addEventListener('click', () => {
    outputText.value = '';
    copyTextBtn.disabled = true;
});

// Real-time processing as user types (optional)
inputText.addEventListener('input', () => {
    const input = inputText.value;
    
    if (input.trim()) {
        const result = removeStars(input);
        outputText.value = result.cleanedText;
        updateStats(input, result.cleanedText, result.starsRemoved);
        
        // Enable copy button if there's output
        if (result.cleanedText) {
            copyTextBtn.disabled = false;
        }
    } else {
        // Clear output when input is empty
        outputText.value = '';
        updateStats('', '', 0);
        copyTextBtn.disabled = true;
    }
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Set initial state
    copyTextBtn.disabled = true;
    updateStats('', '', 0);
    
    // Focus on input textarea
    inputText.focus();
    
    // Add some example text for demonstration
    const exampleText = `This is an example text with **bold** markers and **another** set of stars. 
The tool will remove all ** characters from this text, making it clean and readable.`;
    
    // Uncomment the line below to show example text on page load
    // inputText.value = exampleText;
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to process text
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        removeStarsBtn.click();
    }
    
    // Ctrl/Cmd + C to copy when output is focused
    if ((e.ctrlKey || e.metaKey) && e.key === 'c' && document.activeElement === outputText) {
        e.preventDefault();
        copyTextBtn.click();
    }
});

// Add some helpful tooltips and instructions
const addTooltips = () => {
    // Add title attributes for better UX
    inputText.title = 'Enter your text here. The tool will automatically remove all ** characters.';
    outputText.title = 'This shows your text with all ** characters removed.';
    removeStarsBtn.title = 'Click to process the text (or use Ctrl+Enter)';
    copyTextBtn.title = 'Copy the cleaned text to clipboard (or use Ctrl+C when output is focused)';
    clearInputBtn.title = 'Clear the input text area';
    clearOutputBtn.title = 'Clear the output text area';
};

// Initialize tooltips
document.addEventListener('DOMContentLoaded', addTooltips);
