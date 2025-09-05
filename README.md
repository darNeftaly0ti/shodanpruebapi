# Shodan Guatemala Scanner

Script de consola desarrollado en TypeScript para consultar la API de Shodan con filtros específicos para Guatemala.

## 🎯 Funcionalidades

- ✅ Consulta dirigida específicamente a Guatemala (ciudad: Jalapa)
- ✅ Filtrado sin uso de organización (org:) como solicitado
- ✅ Muestra todos los resultados en consola
- ✅ Genera resumen con:
  - Total de direcciones IP identificadas
  - Total de IPs por puerto abierto
- ✅ Incluye información del estudiante (carnet, nombre, curso, sección)

## 🚀 Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Configurar API Key de Shodan:**
   - Regístrate en [Shodan.io](https://www.shodan.io/)
   - Obtén tu API key en [Account Settings](https://account.shodan.io/)
   - Configura la variable de entorno:
   ```bash
   # Windows (PowerShell)
   $env:SHODAN_API_KEY="tu_api_key_aqui"
   
   # Windows (CMD)
   set SHODAN_API_KEY=tu_api_key_aqui
   
   # Linux/Mac
   export SHODAN_API_KEY="tu_api_key_aqui"
   ```

## 📝 Configuración Personal

Antes de ejecutar, edita el archivo `shodan.ts` y actualiza la información del estudiante:

```typescript
const ESTUDIANTE_INFO = {
    numeroCarnet: "2024-XXXXX", // Tu número de carnet
    nombreCompleto: "Tu Nombre Completo", // Tu nombre completo
    curso: "Seguridad Informática", // Tu curso
    seccion: "A" // Tu sección
};
```

## 🏃‍♂️ Ejecución

```bash
# Ejecutar directamente con ts-node
npm start

# O compilar y ejecutar
npm run build
node shodan.js
```

## 📊 Salida del Script

El script mostrará:

1. **Información del estudiante**
2. **Detalles de la consulta** (filtro aplicado)
3. **Resultados detallados** de cada dispositivo encontrado
4. **Resumen estadístico** con:
   - Total de resultados
   - Total de IPs únicas
   - Distribución de puertos abiertos
   - Detalle por IP

## 🔍 Filtro Utilizado

```
city:"Jalapa" country:"GT"
```

- **Ciudad:** Jalapa
- **País:** Guatemala (código GT)
- **Sin filtros de organización** (como solicitado)

## ⚠️ Consideraciones

- **API Key requerida:** Necesitas una cuenta activa en Shodan
- **Límites de consulta:** Respeta los límites de tu plan de Shodan
- **Uso ético:** Este script es para fines educativos únicamente
- **Resultados variables:** Los resultados pueden variar según la indexación de Shodan

## 🛠️ Tecnologías Utilizadas

- **TypeScript** - Lenguaje principal
- **Axios** - Cliente HTTP para la API
- **Node.js** - Runtime de JavaScript
- **Shodan API** - Servicio de búsqueda de dispositivos

## 📚 Estructura del Proyecto

```
shodan/
├── shodan.ts          # Script principal
├── package.json       # Dependencias y scripts
└── README.md         # Documentación
```

## 🎓 Información Académica

- **Universidad:** Universidad Mariano Gálvez de Guatemala
- **Curso:** Seguridad Informática
- **Propósito:** Análisis de dispositivos expuestos en internet



lamentablemete para usar el api es necesario tener una cuenta pagada