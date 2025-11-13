# ⚖️ ACTA JUP - Extensión de Chrome

## Transcripción de Audiencias Judiciales en Tiempo Real

[![Chrome](https://img.shields.io/badge/Chrome-Extension-blue?logo=google-chrome)](https://www.google.com/chrome/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-1.0.0-orange.svg)](https://github.com/tu-usuario/acta-jup-extension)

Extensión de Chrome que transcribe audiencias de **Zoom** y **Google Meet** en tiempo real y genera actas judiciales automáticamente. Diseñada específicamente para los Juzgados Penales Unipersonales del Perú.

---

## 🎯 Características

- 🎙️ **Transcripción en tiempo real** - Captura todo lo que se dice en la audiencia
- 🏛️ **3 plantillas de juzgados** - Primer, Segundo y Tercer JUP preconfigurados
- 📄 **Generación automática de actas** - Formato judicial formal
- 💾 **Guardado automático** - No pierdes nada si se cierra el navegador
- 📥 **Descarga en Word y PDF** - Formatos profesionales listos para usar
- 🆓 **100% GRATIS** - Sin API Keys, sin costos, sin límites
- 🔒 **Privado** - Todo se procesa localmente en tu navegador

---

## 📸 Capturas de Pantalla

### Panel de Control
![Popup](https://via.placeholder.com/400x300/667eea/ffffff?text=Panel+de+Control)

### Transcripción en Tiempo Real
![Sidebar](https://via.placeholder.com/400x600/764ba2/ffffff?text=Transcripción+en+Tiempo+Real)

---

## 🚀 Instalación

### Requisitos
- Google Chrome (versión 88 o superior)
- Micrófono funcional
- Permisos de micrófono habilitados

### Pasos de Instalación

1. **Descarga la extensión**
   ```bash
   # Opción A: Clonar el repositorio
   git clone https://github.com/tu-usuario/acta-jup-extension.git
   
   # Opción B: Descargar ZIP
   # Haz clic en "Code" > "Download ZIP" y extrae
   ```

2. **Abrir Chrome Extensions**
   - Abre Chrome
   - Ve a: `chrome://extensions/`
   - O menú ⋮ > Más herramientas > Extensiones

3. **Activar Modo Desarrollador**
   - En la esquina superior derecha
   - Activa el interruptor "Modo de desarrollador"

4. **Cargar la Extensión**
   - Haz clic en "Cargar extensión sin empaquetar"
   - Selecciona la carpeta `extension` del proyecto
   - ¡Listo! Verás el icono ⚖️ en tu barra de Chrome

---

## 📖 Cómo Usar

### 1️⃣ Únete a una Reunión
- Abre **Zoom** o **Google Meet**
- Únete a una audiencia judicial

### 2️⃣ Abre la Extensión
- Haz clic en el icono ⚖️ de ACTA JUP
- Selecciona el juzgado correspondiente:
  - **Primer JUP** - Juez: Floresmila Reyes Espinoza
  - **Segundo JUP** - Juez: Erica Patricia Espinoza Tello
  - **Tercer JUP** - Juez: Eber Raúl Quiroz Laguna

### 3️⃣ Iniciar Transcripción
- Haz clic en **"🎙️ Iniciar Transcripción"**
- Permite el acceso al micrófono si te lo pide
- Se abrirá un panel lateral a la derecha

### 4️⃣ Ver Transcripción en Tiempo Real
- El panel mostrará todo lo que se dice
- Texto en **negro** = confirmado
- Texto en **azul** = provisional
- Se guarda automáticamente cada 30 segundos

### 5️⃣ Generar Acta
- Cuando termines, haz clic en:
  - **"📄 Descargar Word"** - Formato .doc
  - **"📕 Descargar PDF"** - Abre ventana de impresión
- El acta incluye:
  - Encabezado del juzgado
  - Fecha y hora
  - Transcripción completa
  - Formato judicial formal
  - Firma del juez

---

## 🏛️ Juzgados Configurados

### Primer Juzgado Penal Unipersonal
- **Juez:** FLORESMILA REYES ESPINOZA
- Formato específico del Primer JUP

### Segundo Juzgado Penal Unipersonal
- **Juez:** ERICA PATRICIA ESPINOZA TELLO
- Formato específico del Segundo JUP

### Tercer Juzgado Penal Unipersonal
- **Juez:** EBER RAÚL QUIROZ LAGUNA
- Formato específico del Tercer JUP

---

## 🔧 Tecnologías

- **Chrome Extension Manifest V3** - Última versión de extensiones
- **Web Speech API** - Reconocimiento de voz del navegador
- **JavaScript Vanilla** - Sin dependencias externas
- **CSS3** - Diseño moderno y responsivo
- **Chrome Storage API** - Almacenamiento local

---

## 📋 Formato del Acta Generada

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

## 💡 Consejos para Mejores Resultados

1. **Audio claro** - Usa un micrófono de buena calidad
2. **Sin ruido de fondo** - Ambiente tranquilo
3. **Habla pausado** - Permite que la IA procese
4. **Verifica permisos** - Chrome debe tener acceso al micrófono
5. **Revisa el acta** - Siempre verifica antes de usar oficialmente

---

## ❓ Preguntas Frecuentes

### ¿Es realmente gratis?
Sí, 100% gratis. Usa la Web Speech API del navegador que es gratuita.

### ¿Necesito internet?
Sí, la Web Speech API requiere conexión a internet.

### ¿Funciona en otros navegadores?
Solo en Chrome y navegadores basados en Chromium (Edge, Brave, Opera).

### ¿Qué tan precisa es la transcripción?
Depende de la calidad del audio. Generalmente es muy buena para español.

### ¿Dónde se guardan las actas?
Se descargan a tu carpeta de Descargas. También se guardan en el almacenamiento local del navegador.

### ¿Es seguro?
Sí, todo se procesa localmente en tu navegador. No se envía información a servidores externos.

---

## 🐛 Solución de Problemas

### "No se detecta el micrófono"
- Ve a: `chrome://settings/content/microphone`
- Asegúrate de que Chrome tenga permisos
- Verifica que el micrófono funcione

### "La transcripción no funciona"
- Verifica tu conexión a internet
- Recarga la página de la reunión
- Reinicia Chrome

### "El panel no aparece"
- Haz clic en el icono de la extensión
- Verifica que estés en Zoom o Google Meet
- Recarga la extensión en `chrome://extensions/`

---

## 🤝 Contribuir

¿Quieres mejorar ACTA JUP? ¡Las contribuciones son bienvenidas!

1. Fork el repositorio
2. Crea una rama: `git checkout -b feature/nueva-funcionalidad`
3. Commit tus cambios: `git commit -am 'Agregar nueva funcionalidad'`
4. Push a la rama: `git push origin feature/nueva-funcionalidad`
5. Crea un Pull Request

---

## 📝 Roadmap

- [ ] Exportar a Word (.docx) nativo
- [ ] Edición de transcripción en tiempo real
- [ ] Múltiples idiomas
- [ ] Identificación de hablantes
- [ ] Integración con sistemas judiciales
- [ ] Historial de actas con búsqueda
- [ ] Sincronización en la nube
- [ ] Plantillas personalizables

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

---

## 👥 Autores

- **Equipo ACTA JUP** - Desarrollo inicial

---

## 🙏 Agradecimientos

- A los Juzgados Penales Unipersonales por su feedback
- A la comunidad de Chrome Extensions
- A todos los que contribuyen al proyecto

---

## 📞 Contacto

¿Preguntas? ¿Sugerencias? ¿Problemas?

- 📧 Email: [tu-email@ejemplo.com]
- 🐛 Issues: [GitHub Issues](https://github.com/tu-usuario/acta-jup-extension/issues)
- 💬 Discusiones: [GitHub Discussions](https://github.com/tu-usuario/acta-jup-extension/discussions)

---

## ⭐ Dale una Estrella

Si esta extensión te ayuda en tu trabajo, ¡dale una estrella! ⭐

---

**ACTA JUP** - Automatizando la justicia, un acta a la vez. ⚖️

---

## 📊 Estadísticas

![GitHub stars](https://img.shields.io/github/stars/tu-usuario/acta-jup-extension?style=social)
![GitHub forks](https://img.shields.io/github/forks/tu-usuario/acta-jup-extension?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/tu-usuario/acta-jup-extension?style=social)
