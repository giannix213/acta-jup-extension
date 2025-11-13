// Background service worker para ACTA JUP

// Instalación
chrome.runtime.onInstalled.addListener(() => {
  console.log('✅ ACTA JUP instalada correctamente');
  
  // Configuración inicial
  chrome.storage.local.set({
    selectedJuzgado: 'primer_jup',
    transcriptions: [],
    actas: []
  });
});

// Escuchar mensajes
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'transcriptionStarted') {
    // Actualizar icono cuando inicia transcripción
    chrome.action.setBadgeText({ text: '🎙️' });
    chrome.action.setBadgeBackgroundColor({ color: '#28a745' });
  } else if (message.action === 'transcriptionStopped') {
    // Limpiar badge cuando detiene
    chrome.action.setBadgeText({ text: '' });
  }
});

// Detectar cuando se abre una reunión
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete') {
    if (tab.url && (tab.url.includes('meet.google.com') || tab.url.includes('zoom.us'))) {
      // Notificar que hay una reunión activa
      chrome.action.setBadgeText({ text: '✓', tabId });
      chrome.action.setBadgeBackgroundColor({ color: '#667eea', tabId });
    }
  }
});

console.log('🚀 ACTA JUP background service worker running');
