// cine.js
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('contenido-interno');
    const params = new URLSearchParams(window.location.search);
    const cineId = parseInt(params.get("id"));

    // Base de datos simulada
    const cines = {
        1: {
            nombre: "Excelsior",
            direccion: "Jirón de la Unión 780 - Lima",
            telefono: "714-1865 anexo 865",
            imagen: "img/cine/1.2.jpg",
            peliculas: [
                { titulo: "GUERRERO", horarios: "13:00 / 15:30 / 18:00" },
                { titulo: "MOANA", horarios: "14:00 / 16:00 / 20:00" }
            ]
        },
        2: {
            nombre: "Benavides",
            direccion: "Av. Benavides 1234 - Miraflores",
            telefono: "714-9999",
            imagen: "img/cine/2.2.jpg",
            peliculas: [
                { titulo: "Rogue One", horarios: "13:30 / 15:00 / 21:00" }
            ]
        }
    };

    const cine = cines[cineId];

    if (!cine) {
        container.innerHTML = "<h2>Cine no encontrado</h2>";
        return;
    }

    let html = `
        <h2>Cinestar ${cine.nombre}</h2>
        <div class="cine-info">
            <p>${cine.direccion}</p>
            <p>Teléfono: ${cine.telefono}</p><br/>
            <img src="${cine.imagen}" width="300"/><br/><br/>
            <h3>Películas en este cine:</h3>
            <div class="tabla">
                <div class="fila">
                    <div class="celda-cabecera">Películas</div>
                    <div class="celda-cabecera">Horarios</div>
                </div>
    `;

    cine.peliculas.forEach(peli => {
        html += `
            <div class="fila">
                <div class="celda-titulo">${peli.titulo}</div>
                <div class="celda">${peli.horarios}</div>
            </div>
        `;
    });

    html += `</div></div>`;
    container.innerHTML = html;
});