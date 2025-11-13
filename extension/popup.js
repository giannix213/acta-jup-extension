// Estado de la extensión
let selectedJuzgado = 'primer_jup';
let isRecording = false;

// Elementos del DOM
const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const startBtn = document.getElementById('startBtn');
const viewBtn = document.getElementById('viewBtn');
const juzgadoBtns = document.querySelectorAll('.juzgado-btn');

// Inicializar
document.addEventListener('DOMContentLoaded', async () => {
  // Cargar juzgado guardado
  const stored = await chrome.storage.local.get(['selectedJuzgado']);
  if (stored.selectedJuzgado) {
    selectedJuzgado = stored.selectedJuzgado;
    updateJuzgadoButtons();
  }

  // Verificar si hay reunión activa
  checkMeetingStatus();
});

// Seleccionar juzgado
juzgadoBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    selectedJuzgado = btn.dataset.juzgado;
    updateJuzgadoButtons();
    chrome.storage.local.set({ selectedJuzgado });
  });
});

function updateJuzgadoButtons() {
  juzgadoBtns.forEach(btn => {
    if (btn.dataset.juzgado === selectedJuzgado) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// Botón de iniciar/detener
startBtn.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (!tab.url.includes('meet.google.com') && !tab.url.includes('zoom.us')) {
    alert('Por favor, abre una reunión de Zoom o Google Meet primero');
    return;
  }

  if (!isRecording) {
    // Iniciar transcripción
    chrome.tabs.sendMessage(tab.id, {
      action: 'startTranscription',
      juzgado: selectedJuzgado
    });
    
    isRecording = true;
    startBtn.textContent = '⏹️ Detener Transcripción';
    startBtn.style.background = '#dc3545';
    statusDot.classList.add('active');
    statusText.textContent = 'Transcribiendo en tiempo real...';
  } else {
    // Detener transcripción
    chrome.tabs.sendMessage(tab.id, {
      action: 'stopTranscription'
    });
    
    isRecording = false;
    startBtn.textContent = '🎙️ Iniciar Transcripción';
    startBtn.style.background = '#667eea';
    statusDot.classList.remove('active');
    statusText.textContent = 'Transcripción detenida';
  }
});

// Ver actas guardadas
viewBtn.addEventListener('click', () => {
  chrome.tabs.create({ url: chrome.runtime.getURL('history.html') });
});

// Verificar estado de la reunión
async function checkMeetingStatus() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (tab && (tab.url.includes('meet.google.com') || tab.url.includes('zoom.us'))) {
    statusText.textContent = 'Reunión detectada - Lista para transcribir';
    startBtn.disabled = false;
  } else {
    statusText.textContent = 'No hay reunión activa';
    startBtn.disabled = true;
  }
}

// Escuchar mensajes del content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'transcriptionStarted') {
    isRecording = true;
    startBtn.textContent = '⏹️ Detener Transcripción';
    statusDot.classList.add('active');
    statusText.textContent = 'Transcribiendo...';
  } else if (message.action === 'transcriptionStopped') {
    isRecording = false;
    startBtn.textContent = '🎙️ Iniciar Transcripción';
    statusDot.classList.remove('active');
    statusText.textContent = 'Transcripción detenida';
  }
});
