// AirEase Accessibility Features
let textSize = 'medium';
let contrastMode = false;
let voiceAssistEnabled = false;

// Text Size Control
function changeTextSize(size) {
  const body = document.body;
  body.classList.remove('text-small', 'text-medium', 'text-large');
  body.classList.add(`text-${size}`);
  textSize = size;
  announce(`Text size changed to ${size}`);
  localStorage.setItem('textSize', size);
}

// Contrast Mode Toggle
function toggleContrast() {
  const body = document.body;
  contrastMode = !contrastMode;
  if (contrastMode) {
    body.classList.add('high-contrast');
    announce('High contrast mode enabled');
  } else {
    body.classList.remove('high-contrast');
    announce('High contrast mode disabled');
  }
  localStorage.setItem('contrastMode', contrastMode);
}

// Voice Assist Toggle
function toggleVoiceAssist() {
  voiceAssistEnabled = !voiceAssistEnabled;
  const btn = document.getElementById('voiceAssistBtn');
  
  if (voiceAssistEnabled) {
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    announce('Voice assist enabled. Hover over elements to hear descriptions.');
    enableVoiceAssist();
  } else {
    btn.style.background = 'linear-gradient(135deg, var(--primary-blue), var(--primary-purple))';
    announce('Voice assist disabled');
    disableVoiceAssist();
  }
  localStorage.setItem('voiceAssist', voiceAssistEnabled);
}

// Screen Reader Announcements
function announce(message) {
  const announcement = document.getElementById('aria-live-region') || createLiveRegion();
  announcement.textContent = message;
  
  // Also speak if voice assist is enabled
  if (voiceAssistEnabled && 'speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    speechSynthesis.speak(utterance);
  }
}

function createLiveRegion() {
  const region = document.createElement('div');
  region.id = 'aria-live-region';
  region.setAttribute('aria-live', 'polite');
  region.setAttribute('aria-atomic', 'true');
  region.className = 'sr-only';
  document.body.appendChild(region);
  return region;
}

// Voice Assist for Interactive Elements
function enableVoiceAssist() {
  const interactiveElements = document.querySelectorAll('button, a, input, select, .card');
  
  interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', speakElement);
    element.addEventListener('focus', speakElement);
  });
}

function disableVoiceAssist() {
  const interactiveElements = document.querySelectorAll('button, a, input, select, .card');
  
  interactiveElements.forEach(element => {
    element.removeEventListener('mouseenter', speakElement);
    element.removeEventListener('focus', speakElement);
  });
  
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
  }
}

function speakElement(event) {
  if (!voiceAssistEnabled || !('speechSynthesis' in window)) return;
  
  const element = event.target;
  let text = '';
  
  if (element.getAttribute('aria-label')) {
    text = element.getAttribute('aria-label');
  } else if (element.tagName === 'BUTTON') {
    text = `Button: ${element.textContent.trim()}`;
  } else if (element.tagName === 'A') {
    text = `Link: ${element.textContent.trim()}`;
  } else if (element.tagName === 'INPUT') {
    const label = document.querySelector(`label[for="${element.id}"]`);
    text = label ? `Input field: ${label.textContent}` : 'Input field';
  } else if (element.classList.contains('card')) {
    const heading = element.querySelector('h2, h3, h4');
    text = heading ? heading.textContent.trim() : 'Card';
  } else {
    text = element.textContent.trim().substring(0, 100);
  }
  
  if (text) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    speechSynthesis.speak(utterance);
  }
}

// Load saved preferences
function loadPreferences() {
  const savedTextSize = localStorage.getItem('textSize') || 'medium';
  const savedContrast = localStorage.getItem('contrastMode') === 'true';
  const savedVoiceAssist = localStorage.getItem('voiceAssist') === 'true';
  
  changeTextSize(savedTextSize);
  
  if (savedContrast) {
    document.body.classList.add('high-contrast');
    contrastMode = true;
  }
  
  if (savedVoiceAssist) {
    voiceAssistEnabled = true;
    const btn = document.getElementById('voiceAssistBtn');
    if (btn) {
      btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    }
    enableVoiceAssist();
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  createLiveRegion();
  loadPreferences();
  
  // Add keyboard navigation hints
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      document.body.classList.add('keyboard-nav');
    }
  });
  
  document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
  });
});

// Form Validation with Accessibility
function validateForm(formId) {
  const form = document.getElementById(formId);
  const inputs = form.querySelectorAll('input[required], select[required]');
  let isValid = true;
  let firstInvalidField = null;
  
  inputs.forEach(input => {
    const errorId = `${input.id}-error`;
    let errorElement = document.getElementById(errorId);
    
    if (!input.value.trim()) {
      isValid = false;
      
      if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.id = errorId;
        errorElement.className = 'error-message';
        errorElement.style.color = 'var(--error)';
        errorElement.style.fontSize = '0.9rem';
        errorElement.style.marginTop = '0.25rem';
        input.parentNode.appendChild(errorElement);
      }
      
      const label = document.querySelector(`label[for="${input.id}"]`);
      const fieldName = label ? label.textContent : 'This field';
      errorElement.textContent = `${fieldName} is required`;
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', errorId);
      input.style.borderColor = 'var(--error)';
      
      if (!firstInvalidField) {
        firstInvalidField = input;
      }
    } else {
      if (errorElement) {
        errorElement.remove();
      }
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      input.style.borderColor = 'var(--border-color)';
    }
  });
  
  if (!isValid && firstInvalidField) {
    firstInvalidField.focus();
    announce('Please fill in all required fields');
  }
  
  return isValid;
}

// Password Toggle
function togglePassword(inputId) {
  const input = document.getElementById(inputId);
  const button = input.nextElementSibling;
  
  if (input.type === 'password') {
    input.type = 'text';
    button.textContent = '🙈';
    button.setAttribute('aria-label', 'Hide password');
  } else {
    input.type = 'password';
    button.textContent = '👁️';
    button.setAttribute('aria-label', 'Show password');
  }
}
