// Estado de la transcripción
let recognition = null;
let isTranscribing = false;
let currentJuzgado = 'primer_jup';
let transcriptionText = '';
let sidebarInjected = false;

// Configuración de juzgados
const JUZGADOS = {
  primer_jup: {
    name: 'Primer JUP',
    judge: 'FLORESMILA REYES ESPINOZA'
  },
  segundo_jup: {
    name: 'Segundo JUP',
    judge: 'ERICA PATRICIA ESPINOZA TELLO'
  },
  tercer_jup: {
    name: 'Tercer JUP',
    judge: 'EBER RAÚL QUIROZ LAGUNA'
  }
};

// Escuchar mensajes del popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'startTranscription') {
    currentJuzgado = message.juzgado;
    startTranscription();
  } else if (message.action === 'stopTranscription') {
    stopTranscription();
  }
});

// Iniciar transcripción
function startTranscription() {
  if (isTranscribing) return;

  // Verificar soporte de Web Speech API
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    alert('Tu navegador no soporta reconocimiento de voz. Usa Chrome.');
    return;
  }

  // Crear reconocedor de voz
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = 'es-ES';
  recognition.maxAlternatives = 1;

  // Inyectar sidebar si no existe
  if (!sidebarInjected) {
    injectSidebar();
  }

  // Mostrar sidebar
  showSidebar();

  // Eventos del reconocedor
  recognition.onstart = () => {
    isTranscribing = true;
    console.log('🎙️ Transcripción iniciada');
    updateSidebarStatus('Escuchando...', true);
    chrome.runtime.sendMessage({ action: 'transcriptionStarted' });
  };

  recognition.onresult = (event) => {
    let interimTranscript = '';
    let finalTranscript = '';

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      
      if (event.results[i].isFinal) {
        finalTranscript += transcript + ' ';
      } else {
        interimTranscript += transcript;
      }
    }

    if (finalTranscript) {
      transcriptionText += finalTranscript;
      updateSidebarTranscription(transcriptionText, interimTranscript);
      
      // Guardar automáticamente cada 30 segundos
      saveTranscription();
    } else if (interimTranscript) {
      updateSidebarTranscription(transcriptionText, interimTranscript);
    }
  };

  recognition.onerror = (event) => {
    console.error('Error en reconocimiento:', event.error);
    
    if (event.error === 'no-speech') {
      // Reiniciar si no detecta voz
      if (isTranscribing) {
        recognition.start();
      }
    } else if (event.error === 'not-allowed') {
      alert('Permiso de micrófono denegado. Por favor, permite el acceso al micrófono.');
      stopTranscription();
    }
  };

  recognition.onend = () => {
    // Reiniciar automáticamente si aún está transcribiendo
    if (isTranscribing) {
      recognition.start();
    }
  };

  // Iniciar reconocimiento
  recognition.start();
}

// Detener transcripción
function stopTranscription() {
  if (!isTranscribing) return;

  isTranscribing = false;
  
  if (recognition) {
    recognition.stop();
    recognition = null;
  }

  updateSidebarStatus('Transcripción detenida', false);
  chrome.runtime.sendMessage({ action: 'transcriptionStopped' });

  // Guardar transcripción final
  if (transcriptionText.trim()) {
    saveTranscription(true);
  }

  console.log('⏹️ Transcripción detenida');
}

// Inyectar sidebar en la página
function injectSidebar() {
  const sidebar = document.createElement('div');
  sidebar.id = 'actajup-sidebar';
  sidebar.innerHTML = `
    <div class="actajup-header">
      <div class="actajup-logo">⚖️ ACTA JUP</div>
      <button class="actajup-close" id="actajup-close">✕</button>
    </div>
    
    <div class="actajup-status">
      <div class="actajup-status-indicator">
        <div class="actajup-status-dot" id="actajup-status-dot"></div>
        <span id="actajup-status-text">Iniciando...</span>
      </div>
    </div>

    <div class="actajup-juzgado" id="actajup-juzgado">
      <strong>Primer JUP</strong><br>
      <small>Juez: Floresmila Reyes Espinoza</small>
    </div>

    <div class="actajup-transcription">
      <div class="actajup-transcription-label">Transcripción en tiempo real:</div>
      <div class="actajup-transcription-text" id="actajup-transcription"></div>
      <div class="actajup-interim" id="actajup-interim"></div>
    </div>

    <div class="actajup-actions">
      <button class="actajup-btn actajup-btn-primary" id="actajup-generate-word">
        📄 Descargar Word
      </button>
      <button class="actajup-btn actajup-btn-primary" id="actajup-generate-pdf" style="background: #dc3545;">
        📕 Descargar PDF
      </button>
      <button class="actajup-btn actajup-btn-secondary" id="actajup-clear">
        🗑️ Limpiar
      </button>
    </div>
  `;

  document.body.appendChild(sidebar);
  sidebarInjected = true;

  // Event listeners
  document.getElementById('actajup-close').addEventListener('click', hideSidebar);
  document.getElementById('actajup-generate-word').addEventListener('click', generateActaWord);
  document.getElementById('actajup-generate-pdf').addEventListener('click', generateActaPDF);
  document.getElementById('actajup-clear').addEventListener('click', clearTranscription);

  // Actualizar juzgado
  updateJuzgadoDisplay();
}

// Mostrar/ocultar sidebar
function showSidebar() {
  const sidebar = document.getElementById('actajup-sidebar');
  if (sidebar) {
    sidebar.classList.add('actajup-visible');
  }
}

function hideSidebar() {
  const sidebar = document.getElementById('actajup-sidebar');
  if (sidebar) {
    sidebar.classList.remove('actajup-visible');
  }
}

// Actualizar estado en sidebar
function updateSidebarStatus(text, active) {
  const statusText = document.getElementById('actajup-status-text');
  const statusDot = document.getElementById('actajup-status-dot');
  
  if (statusText) statusText.textContent = text;
  if (statusDot) {
    if (active) {
      statusDot.classList.add('active');
    } else {
      statusDot.classList.remove('active');
    }
  }
}

// Actualizar transcripción en sidebar
function updateSidebarTranscription(finalText, interimText) {
  const transcriptionEl = document.getElementById('actajup-transcription');
  const interimEl = document.getElementById('actajup-interim');
  
  if (transcriptionEl) {
    transcriptionEl.textContent = finalText;
    transcriptionEl.scrollTop = transcriptionEl.scrollHeight;
  }
  
  if (interimEl) {
    interimEl.textContent = interimText;
  }
}

// Actualizar display del juzgado
function updateJuzgadoDisplay() {
  const juzgadoEl = document.getElementById('actajup-juzgado');
  if (juzgadoEl && JUZGADOS[currentJuzgado]) {
    const juzgado = JUZGADOS[currentJuzgado];
    juzgadoEl.innerHTML = `
      <strong>${juzgado.name}</strong><br>
      <small>Juez: ${juzgado.judge}</small>
    `;
  }
}

// Limpiar transcripción
function clearTranscription() {
  if (confirm('¿Estás seguro de que quieres limpiar la transcripción?')) {
    transcriptionText = '';
    updateSidebarTranscription('', '');
  }
}

// Generar contenido del acta
function generateActaContent() {
  const juzgado = JUZGADOS[currentJuzgado];
  const fecha = new Date().toLocaleDateString('es-PE', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  const hora = new Date().toLocaleTimeString('es-PE', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return `
ACTA DE AUDIENCIA JUDICIAL

${juzgado.name.toUpperCase()}
JUEZ: ${juzgado.judge}

FECHA: ${fecha}
HORA: ${hora}

═══════════════════════════════════════════════════════════

DESARROLLO DE LA AUDIENCIA:

${transcriptionText.trim()}

═══════════════════════════════════════════════════════════

RESOLUCIÓN:

[Completar con la resolución correspondiente]

═══════════════════════════════════════════════════════════

Siendo las ${hora} horas, se da por concluida la presente audiencia.

_______________________
${juzgado.judge}
Juez - ${juzgado.name}
`;
}

// Generar acta en Word
function generateActaWord() {
  if (!transcriptionText.trim()) {
    alert('No hay transcripción para generar el acta');
    return;
  }

  const acta = generateActaContent();
  
  // Guardar acta
  saveActa(acta);

  // Descargar como Word
  downloadActa(acta);
  
  alert('✅ Acta descargada en formato Word');
}

// Generar acta en PDF
function generateActaPDF() {
  if (!transcriptionText.trim()) {
    alert('No hay transcripción para generar el acta');
    return;
  }

  const acta = generateActaContent();
  
  // Guardar acta
  saveActa(acta);

  // Descargar como PDF
  downloadActaPDF(acta);
  
  alert('✅ Se abrirá la ventana de impresión.\n\nEn "Destino" selecciona "Guardar como PDF"');
}

// Guardar transcripción
function saveTranscription(isFinal = false) {
  const timestamp = Date.now();
  const data = {
    timestamp,
    juzgado: currentJuzgado,
    transcription: transcriptionText,
    isFinal
  };

  chrome.storage.local.get(['transcriptions'], (result) => {
    const transcriptions = result.transcriptions || [];
    transcriptions.push(data);
    chrome.storage.local.set({ transcriptions });
  });
}

// Guardar acta
function saveActa(actaText) {
  const timestamp = Date.now();
  const data = {
    timestamp,
    juzgado: currentJuzgado,
    acta: actaText,
    date: new Date().toISOString()
  };

  chrome.storage.local.get(['actas'], (result) => {
    const actas = result.actas || [];
    actas.push(data);
    chrome.storage.local.set({ actas });
  });
}

// Descargar acta en formato Word (.docx)
async function downloadActa(actaText) {
  const juzgado = JUZGADOS[currentJuzgado];
  const fecha = new Date().toLocaleDateString('es-PE', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  // Crear HTML para convertir a Word
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {
      font-family: 'Times New Roman', Times, serif;
      font-size: 12pt;
      line-height: 1.5;
      margin: 2cm;
    }
    h1 {
      text-align: center;
      font-size: 14pt;
      font-weight: bold;
      margin-bottom: 20px;
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
    }
    .content {
      text-align: justify;
      white-space: pre-wrap;
    }
    .separator {
      text-align: center;
      margin: 20px 0;
    }
    .signature {
      margin-top: 50px;
      text-align: center;
    }
  </style>
</head>
<body>
  ${actaText.replace(/\n/g, '<br>')}
</body>
</html>`;

  // Crear blob con el HTML
  const blob = new Blob([htmlContent], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ACTA_${juzgado.name.replace(/\s+/g, '_')}_${fecha.replace(/\s+/g, '_')}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Descargar acta en formato PDF
function downloadActaPDF(actaText) {
  const juzgado = JUZGADOS[currentJuzgado];
  const fecha = new Date().toLocaleDateString('es-PE', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  // Crear una ventana de impresión con el contenido
  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>ACTA - ${juzgado.name}</title>
  <style>
    @page {
      size: A4;
      margin: 2cm;
    }
    body {
      font-family: 'Times New Roman', Times, serif;
      font-size: 12pt;
      line-height: 1.6;
      color: #000;
    }
    h1 {
      text-align: center;
      font-size: 14pt;
      font-weight: bold;
      margin-bottom: 10px;
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
      font-weight: bold;
    }
    .content {
      text-align: justify;
      white-space: pre-wrap;
      margin: 20px 0;
    }
    .separator {
      text-align: center;
      margin: 20px 0;
      font-weight: bold;
    }
    .signature {
      margin-top: 60px;
      text-align: center;
    }
    @media print {
      body {
        margin: 0;
      }
    }
  </style>
</head>
<body>
  <div class="content">${actaText.replace(/\n/g, '<br>')}</div>
  <script>
    window.onload = function() {
      window.print();
      setTimeout(function() {
        window.close();
      }, 100);
    };
  </script>
</body>
</html>
  `);
  printWindow.document.close();
}

console.log('✅ ACTA JUP extension loaded');
