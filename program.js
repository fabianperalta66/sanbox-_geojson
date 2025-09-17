// crear un objeto mapa desde la clase L que es leaflet

// L representa a la biblioteca Leaflet
// El punto (.) se denomina operador de acceso
// Por ejemplo L.map() permite llamar a la función map() para crear mapas

var map = L.map('map');

// Objeto: Un ejemplar de una clase que tiene atributos y comportamiento definido
// Definir los valores iniciales para el objeto map
// .setView(Arreglo con la latitud y longitud del centro del mapa, nivel de zoom)

map.setView([4.628132185875404, -74.06629398071726], 15);

// crear un objeto capa de teselas (mapa base)

// L.tileLayer (url de donde voy a "extraer" el mapa, un JSON con los valores de configuración)

var urlMap = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

var config = {
    maxZoom: 19
};

var layer = L.tileLayer(urlMap, config);

// agregar la capa al mapa
layer.addTo(map);

// cargar un archivo GeoJSON
// 1. abrir el archivo. En JS hay que tener cuidado con procesos que sean demorados
//    porque JS no es síncrono. Es decir, si una sentencia se demora, JS
//    continúa con las otras.
// 2. Convertir el contenido de ese archivo a formato JSON

async function leerGeoJSON(url) {
    // fetch(): obtener un recurso (archivo remoto o local en servidor)
    var response = await fetch(url);
    return await response.json();
}

// función para leer y agregar el GeoJSON al mapa
async function cargarGeoJSON() {
    // CORRECCIÓN: se debe escribir el nombre de la función exactamente igual
    // (JavaScript distingue mayúsculas y minúsculas)
    var myFile = await leerGeoJSON('map.geojson'); 

    // 3. Agregar el GeoJSON al mapa
    const geoLayer = L.geoJson(myFile);

    geoLayer.addTo(map);

    // OPCIONAL: ajustar el zoom y el centro para que se vea todo el GeoJSON
    map.fitBounds(geoLayer.getBounds());
}

// Llamar a la función para cargar el GeoJSON
cargarGeoJSON();
