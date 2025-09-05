import axios from 'axios';
import dotenv from 'dotenv';

// Cargar variables de entorno desde el archivo .env
dotenv.config();

// Información del estudiante
const ESTUDIANTE_INFO = {
    numeroCarnet: "1990-21-2915", // Reemplazar con tu número de carnet
    nombreCompleto: "Darwin Elmer Neftaly Quiná Ortiz", // Reemplazar con tu nombre
    curso: "Seguridad y auditoria de software", // Ajustar según tu curso
    seccion: "B" // Ajustar según tu sección
};

// Configuración de la API de Shodan
const SHODAN_API_KEY = process.env.SHODAN_API_KEY;
const SHODAN_BASE_URL = 'https://api.shodan.io';

// Interfaz para los resultados de Shodan
interface ShodanResult {
    ip_str: string;
    port: number;
    hostnames: string[];
    city: string;
    country: string;
    org: string;
    product: string;
    version: string;
    timestamp: string;
}

interface ShodanResponse {
    matches: ShodanResult[];
    total: number;
}

// Función para realizar la consulta a la API de Shodan
async function consultarShodan(filtro: string): Promise<ShodanResponse> {
    try {
        console.log(` Realizando consulta con filtro: ${filtro}`);
        
        const response = await axios.get(`${SHODAN_BASE_URL}/shodan/host/search`, {
            params: {
                key: SHODAN_API_KEY,
                query: filtro,
                facets: 'port,country'
            }
        });

        return response.data;
    } catch (error: any) {
        if (error.response?.status === 401) {
            throw new Error(' Error de autenticación: Verifica tu API key de Shodan');
        } else if (error.response?.status === 403) {
            throw new Error(' Error de permisos: Tu API key no tiene permisos suficientes');
        } else if (error.response?.status === 429) {
            throw new Error(' Límite de consultas excedido: Espera antes de realizar otra consulta');
        } else {
            throw new Error(` Error en la consulta: ${error.message}`);
        }
    }
}

// Función para procesar y analizar los resultados
function procesarResultados(resultados: ShodanResult[]) {
    const ipsUnicas = new Set<string>();
    const puertosPorIP = new Map<string, number[]>();
    const conteoPuertos = new Map<number, number>();

    console.log('\n PROCESANDO RESULTADOS...\n');

    resultados.forEach((resultado, index) => {
        const ip = resultado.ip_str;
        const puerto = resultado.port;

        // Agregar IP única
        ipsUnicas.add(ip);

        // Mapear puertos por IP
        if (!puertosPorIP.has(ip)) {
            puertosPorIP.set(ip, []);
        }
        puertosPorIP.get(ip)!.push(puerto);

        // Contar puertos
        conteoPuertos.set(puerto, (conteoPuertos.get(puerto) || 0) + 1);

        // Mostrar información detallada de cada resultado
        console.log(` Resultado ${index + 1}:`);
        console.log(`   IP: ${ip}`);
        console.log(`   Puerto: ${puerto}`);
        console.log(`   Ciudad: ${resultado.city || 'No especificada'}`);
        console.log(`   País: ${resultado.country || 'No especificado'}`);
        console.log(`   Organización: ${resultado.org || 'No especificada'}`);
        console.log(`   Producto: ${resultado.product || 'No especificado'}`);
        console.log(`   Versión: ${resultado.version || 'No especificada'}`);
        console.log(`   Hostnames: ${resultado.hostnames?.join(', ') || 'Ninguno'}`);
        console.log(`   Timestamp: ${resultado.timestamp || 'No especificado'}`);
        console.log('   ' + '-'.repeat(50));
    });

    return {
        ipsUnicas: Array.from(ipsUnicas),
        puertosPorIP,
        conteoPuertos
    };
}

// Función para generar el resumen
function generarResumen(analisis: any, totalResultados: number) {
    console.log('\n' + '='.repeat(80));
    console.log(' RESUMEN DE RESULTADOS');
    console.log('='.repeat(80));

    console.log(`\n Total de resultados encontrados: ${totalResultados}`);
    console.log(` Total de direcciones IP identificadas: ${analisis.ipsUnicas.length}`);

    console.log('\n DISTRIBUCIÓN DE PUERTOS ABIERTOS:');
    console.log('-'.repeat(50));
    
    // Ordenar puertos por frecuencia (descendente)
    const puertosArray: [number, number][] = Array.from(analisis.conteoPuertos.entries()) as [number, number][];
    const puertosOrdenados = puertosArray.sort((a, b) => b[1] - a[1]);

    puertosOrdenados.forEach(([puerto, cantidad]) => {
        const porcentaje = ((cantidad / totalResultados) * 100).toFixed(1);
        console.log(`   Puerto ${puerto}: ${cantidad} servicios (${porcentaje}%)`);
    });

    console.log('\n DETALLE POR IP:');
    console.log('-'.repeat(50));
    
    analisis.ipsUnicas.forEach((ip: string, index: number) => {
        const puertos = analisis.puertosPorIP.get(ip) || [];
        console.log(`   ${index + 1}. ${ip} - Puertos: ${puertos.join(', ')} (${puertos.length} puertos)`);
    });
}

// Función para mostrar información del estudiante
function mostrarInfoEstudiante() {
    console.log('\n' + '='.repeat(80));
    console.log(' INFORMACIÓN DEL ESTUDIANTE');
    console.log('='.repeat(80));
    console.log(` Número de Carnet: ${ESTUDIANTE_INFO.numeroCarnet}`);
    console.log(` Nombre Completo: ${ESTUDIANTE_INFO.nombreCompleto}`);
    console.log(` Curso: ${ESTUDIANTE_INFO.curso}`);
    console.log(` Sección: ${ESTUDIANTE_INFO.seccion}`);
    console.log('='.repeat(80));
}

// Función principal
async function main() {
    try {
        // Mostrar información del estudiante
        mostrarInfoEstudiante();

        // Verificar API key
        if (!SHODAN_API_KEY) {
            console.log('\n ERROR: No se encontró la API key de Shodan');
            console.log('   Verifica que tu archivo .env contenga:');
            console.log('   SHODAN_API_KEY=tu_api_key_aqui');
            console.log('   Obtén tu API key en: https://account.shodan.io/');
            return;
        }

        console.log('\n INICIANDO CONSULTA A SHODAN');
        console.log('='.repeat(80));

        // Filtro para cuentas gratuitas - buscar servicios comunes
        // Las cuentas gratuitas NO pueden usar filtros geográficos (city:, country:)
        const filtro = ''; // Sin filtro - consulta más básica posible
        // const filtro = 'nginx'; // Alternativa
        // const filtro = 'ssh'; // Otra alternativa
        
        console.log(` Filtro aplicado: ${filtro || 'Sin filtro'}`);
        console.log('   - Consulta: Todos los servicios disponibles');
        console.log('   - Sin filtros de organización (org:)');
        console.log('   - Nota: Consulta más básica para cuentas gratuitas');

        // Realizar consulta
        const respuesta = await consultarShodan(filtro);

        if (respuesta.matches.length === 0) {
            console.log('\n No se encontraron resultados para el filtro especificado');
            console.log('   Esto puede deberse a:');
            console.log('   - No hay servidores Apache expuestos');
            console.log('   - Los dispositivos no están indexados por Shodan');
            console.log('   - Restricciones de la API key');
            return;
        }

        // Procesar resultados
        const analisis = procesarResultados(respuesta.matches);

        // Generar resumen
        generarResumen(analisis, respuesta.matches.length);

        console.log('\n Consulta completada exitosamente');
        console.log(` Fecha y hora: ${new Date().toLocaleString('es-GT')}`);

    } catch (error: any) {
        console.error('\n ERROR:', error.message);
        
        if (error.message.includes('API key')) {
            console.log('\n SOLUCIÓN:');
            console.log('   1. Regístrate en https://www.shodan.io/');
            console.log('   2. Obtén tu API key en https://account.shodan.io/');
            console.log('   3. Configura la variable de entorno o reemplaza en el código');
        }
    }
}

// Ejecutar el script
if (require.main === module) {
    main().catch(console.error);
}

export { main, consultarShodan, procesarResultados, generarResumen };


// comando para ejecutar el script: npx ts-node shodan.ts