# ⚖️ ACTA JUP - Extensión de Chrome

## Transcripción de Audiencias Judiciales en Tiempo Real

Extensión de Chrome que transcribe audiencias de Zoom y Google Meet en tiempo real y genera actas judiciales automáticamente.

---

## ✨ Características

- 🎙️ **Transcripción en tiempo real** usando Web Speech API
- 🏛️ **3 plantillas de juzgados** preconfiguradas
- 📄 **Generación automática de actas** judiciales
- 💾 **Guardado automático** de transcripciones
- 📥 **Descarga de actas** en formato texto
- 🆓 **100% GRATIS** - Sin API Keys, sin costos
- 🔒 **Privado** - Todo se procesa localmente

---

## 🚀 Instalación

### Paso 1: Cargar la extensión en Chrome

1. Abre Chrome y ve a: `chrome://extensions/`
2. Activa el **"Modo de desarrollador"** (esquina superior derecha)
3. Haz clic en **"Cargar extensión sin empaquetar"**
4. Selecciona la carpeta `extension` de este proyecto
5. ¡Listo! Verás el icono de ACTA JUP en tu barra de herramientas

---

## 📖 Cómo Usar

### 1. Únete a una Reunión

- Abre una reunión de **Zoom** o **Google Meet**
- La extensión detectará automáticamente la reunión

### 2. Selecciona el Juzgado

- Haz clic en el icono de ACTA JUP
- Selecciona el juzgado correspondiente:
  - **Primer JUP** - Juez: Floresmila Reyes Espinoza
  - **Segundo JUP** - Juez: Erica Patricia Espinoza Tello
  - **Tercer JUP** - Juez: Eber Raúl Quiroz Laguna

### 3. Iniciar Transcripción

- Haz clic en **"🎙️ Iniciar Transcripción"**
- Permite el acceso al micrófono si te lo pide
- Se abrirá un panel lateral con la transcripción en tiempo real

### 4. Ver la Transcripción

- El panel lateral mostrará:
  - Estado de la transcripción (activa/inactiva)
  - Juzgado seleccionado
  - Transcripción en tiempo real
  - Texto provisional (en azul)

### 5. Generar Acta

- Cuando termines, haz clic en **"📄 Generar Acta"**
- El acta se generará automáticamente con:
  - Encabezado del juzgado
  - Fecha y hora
  - Transcripción completa
  - Formato judicial formal
- El acta se descargará automáticamente

---

## 🎯 Funcionalidades del Panel Lateral

### Botones Disponibles:

- **📄 Generar Acta** - Crea el acta judicial formal
- **🗑️ Limpiar** - Borra la transcripción actual
- **✕ Cerrar** - Oculta el panel (la transcripción continúa)

### Indicadores:

- **Punto verde pulsante** - Transcribiendo activamente
- **Punto rojo** - Transcripción detenida
- **Texto azul** - Transcripción provisional (aún no confirmada)
- **Texto negro** - Transcripción confirmada

---

## 🔧 Requisitos

- **Google Chrome** (versión 88 o superior)
- **Micrófono** funcional
- **Permisos de micrófono** habilitados
- Conexión a **Zoom** o **Google Meet**

---

## 🌐 Plataformas Soportadas

✅ **Google Meet** (meet.google.com)
✅ **Zoom** (zoom.us)

---

## 💡 Consejos para Mejores Resultados

1. **Habla claro** - Pronuncia bien las palabras
2. **Evita ruido de fondo** - Usa un lugar tranquilo
3. **Micrófono de calidad** - Mejor audio = mejor transcripción
4. **Pausas naturales** - Permite que la IA procese
5. **Revisa el acta** - Siempre verifica antes de usar oficialmente

---

## 🔒 Privacidad y Seguridad

- ✅ **Todo es local** - No se envía nada a servidores externos
- ✅ **Sin registro** - No guardamos datos personales
- ✅ **Sin tracking** - No rastreamos tu actividad
- ✅ **Código abierto** - Puedes revisar todo el código

---

## ❓ Preguntas Frecuentes

### ¿Es realmente gratis?
Sí, 100% gratis. Usa la Web Speech API del navegador que es gratuita.

### ¿Necesito internet?
Sí, la Web Speech API requiere conexión a internet para funcionar.

### ¿Funciona en otros navegadores?
Solo en Chrome y navegadores basados en Chromium (Edge, Brave, etc.).

### ¿Qué tan precisa es la transcripción?
Depende de la calidad del audio y la claridad del habla. Generalmente es muy buena para español.

### ¿Puedo editar la transcripción?
Actualmente no, pero puedes copiar el texto y editarlo en otro programa.

### ¿Dónde se guardan las actas?
Se descargan automáticamente a tu carpeta de Descargas.

---

## 🐛 Solución de Problemas

### "No se detecta el micrófono"
- Verifica que Chrome tenga permisos de micrófono
- Ve a: chrome://settings/content/microphone
- Asegúrate de que el sitio tenga permisos

### "La transcripción no funciona"
- Verifica tu conexión a internet
- Recarga la página de la reunión
- Reinicia Chrome

### "El panel no aparece"
- Haz clic en el icono de la extensión
- Verifica que estés en una reunión de Zoom o Meet
- Recarga la extensión en chrome://extensions/

---

## 📝 Formato del Acta Generada

```
ACTA DE AUDIENCIA JUDICIAL

[NOMBRE DEL JUZGADO]
JUEZ: [NOMBRE DEL JUEZ]

FECHA: [Fecha actual]
HORA: [Hora actual]

═══════════════════════════════════════════════════════════

DESARROLLO DE LA AUDIENCIA:

[Transcripción completa de la audiencia]

═══════════════════════════════════════════════════════════

RESOLUCIÓN:

[Completar con la resolución correspondiente]

═══════════════════════════════════════════════════════════

Siendo las [hora] horas, se da por concluida la presente audiencia.

_______________________
[NOMBRE DEL JUEZ]
Juez - [NOMBRE DEL JUZGADO]
```

---

## 🔄 Actualizaciones Futuras

- [ ] Exportar a Word (.docx)
- [ ] Edición de transcripción en tiempo real
- [ ] Múltiples idiomas
- [ ] Identificación de hablantes
- [ ] Integración con sistemas judiciales
- [ ] Historial de actas con búsqueda

---

## 📞 Soporte

Para problemas o sugerencias, contacta al equipo de desarrollo.

---

## 📄 Licencia

MIT License - Uso libre para fines judiciales

---

**ACTA JUP** - Automatizando la justicia, un acta a la vez. ⚖️
