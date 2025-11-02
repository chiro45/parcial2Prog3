# 📚 INSTRUCCIONES PARA ESTUDIANTES - PARCIAL 2

## Simpson Characters Explorer - TypeScript & API

---

## 🚀 CÓMO EJECUTAR TU PROYECTO

### Opción 1: Live Server (Recomendado)
1. Abre VS Code
2. Instala la extensión "Live Server" si no la tienes
3. Click derecho en `index.html`
4. Selecciona "Open with Live Server"
5. Se abrirá en tu navegador automáticamente

### Opción 2: Navegador directo
1. Abre tu navegador (Chrome/Firefox/Edge)
2. Arrastra el archivo `index.html` al navegador
3. O presiona `Ctrl+O` y selecciona el archivo

---

## 📦 INSTALACIÓN DE TYPESCRIPT

### Windows:
```bash
# Instalar Node.js desde https://nodejs.org
# Luego en terminal:
npm install -g typescript
```

### Mac/Linux:
```bash
# Si tienes Node.js:
npm install -g typescript

# O con sudo si necesario:
sudo npm install -g typescript
```

### Verificar instalación:
```bash
tsc --version
# Debe mostrar: Version 5.x.x
```

---

## 🔨 COMPILAR TYPESCRIPT

### Compilar una vez:
```bash
tsc app.ts
# Genera app.js
```

### Compilar con configuración:
```bash
tsc
# Usa tsconfig.json
```

### Compilar y observar cambios:
```bash
tsc --watch
# o
tsc -w
```

---

## 📋 CHECKLIST ANTES DE ENTREGAR

### Archivos requeridos:
- [ ] `index.html` - Estructura HTML
- [ ] `styles.css` - Estilos CSS
- [ ] `app.ts` - Código TypeScript fuente
- [ ] `app.js` - JavaScript compilado
- [ ] `tsconfig.json` - Configuración TypeScript

### Verificaciones importantes:
- [ ] **NO hay errores en consola** (F12 → Console)
- [ ] **Los personajes se cargan** al abrir la página
- [ ] **El buscador funciona** al escribir
- [ ] **TypeScript compila** sin errores: `tsc`
- [ ] **Responsive funciona** (F12 → Toggle device)

### Funcionalidades mínimas:
- [ ] Muestra personajes de Los Simpsons
- [ ] Buscador filtra por nombre
- [ ] Buscador filtra por ocupación
- [ ] Contador de resultados se actualiza
- [ ] Loader aparece mientras carga

### Features extra (implementar 2):
- [ ] Debounce en búsqueda
- [ ] Lazy loading de imágenes
- [ ] Botón ordenar A-Z / Z-A
- [ ] Modo oscuro/claro
- [ ] Paginación

---

## 🐛 ERRORES COMUNES Y SOLUCIONES

### Error: "Cannot find module 'typescript'"
**Solución:** Instala TypeScript globalmente
```bash
npm install -g typescript
```

### Error: "tsc is not recognized"
**Solución:** Agrega npm a tu PATH o usa npx
```bash
npx tsc app.ts
```

### Error: "CORS blocked"
**Solución:** Usa Live Server, no abras el HTML directo

### Error: "Cannot use import statement"
**Solución:** En tsconfig.json usa:
```json
"module": "ES6",
"target": "ES6"
```

### Error: "Property does not exist on type"
**Solución:** Define las interfaces correctamente:
```typescript
interface Character {
    id: number;
    name: string;
    image: string;
    occupation: string;
}
```

---

## 💡 TIPS DE ÚLTIMA HORA

### 1. Verificar TypeScript
```bash
# Ver errores de TypeScript:
tsc --noEmit

# Ver todos los errores detallados:
tsc --noEmit --listFiles
```

### 2. Limpiar console.log
```javascript
// Buscar y eliminar todos los console.log
// En VS Code: Ctrl+F → console.log
```

### 3. Probar responsive
- Chrome DevTools: F12
- Toggle device toolbar: Ctrl+Shift+M
- Probar: iPhone, iPad, Desktop

### 4. Validar HTML/CSS
- HTML: https://validator.w3.org
- CSS: https://jigsaw.w3.org/css-validator

---

## 📝 ESTRUCTURA DE ENTREGA

```
parcial2_apellido_nombre/
│
├── index.html          # Estructura HTML
├── styles.css          # Estilos CSS
├── app.ts             # TypeScript fuente
├── app.js             # JavaScript compilado
├── app.js.map         # Source map (opcional)
└── tsconfig.json      # Configuración TS
```

### Comprimir para entregar:
```bash
# Windows (PowerShell):
Compress-Archive -Path * -DestinationPath parcial2_apellido_nombre.zip

# Mac/Linux:
zip -r parcial2_apellido_nombre.zip *
```

---

## ⏰ GESTIÓN DEL TIEMPO

Si te quedan 30 minutos:
1. **Prioridad 1:** Asegurar que funcione el fetch y se vean personajes
2. **Prioridad 2:** Hacer funcionar el buscador básico
3. **Prioridad 3:** Verificar que TypeScript compile
4. **Prioridad 4:** Revisar responsive design
5. **Prioridad 5:** Agregar features extra si hay tiempo

---

## 🆘 SOLUCIÓN DE EMERGENCIA

Si algo no funciona a último momento:

### Fetch mínimo funcional:
```typescript
async function fetchCharacters(): Promise<any[]> {
    try {
        const response = await fetch('https://thesimpsonsapi.com/api/characters');
        const data = await response.json();
        return data.characters;
    } catch (error) {
        console.error(error);
        return [];
    }
}
```

### Renderizado mínimo:
```typescript
function renderCharacters(characters: any[]): void {
    const grid = document.querySelector('#charactersGrid')!;
    grid.innerHTML = characters.map(char => `
        <div class="character-card">
            <img src="${char.image}" alt="${char.name}">
            <h2>${char.name}</h2>
            <p>${char.occupation}</p>
        </div>
    `).join('');
}
```

### Filtro mínimo:
```typescript
function filterCharacters(searchTerm: string): void {
    const filtered = state.characters.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    renderCharacters(filtered);
}
```

---

## ✅ ÚLTIMO CHECKLIST

Antes de entregar, verifica:
- [ ] Sin errores en consola (F12)
- [ ] Funciona en Chrome
- [ ] Funciona en Firefox
- [ ] TypeScript compila (`tsc`)
- [ ] Archivos nombrados correctamente
- [ ] ZIP creado correctamente
- [ ] Nombre del ZIP: `parcial2_apellido_nombre.zip`

---

**¡MUCHO ÉXITO EN TU EXAMEN!** 🚀

Si tienes dudas de último momento, respira profundo, revisa los requisitos básicos y asegúrate de que lo esencial funcione. Es mejor entregar algo funcional básico que algo complejo que no funciona.