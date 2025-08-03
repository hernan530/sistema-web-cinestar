document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('contenido-interno');

    const cines = [
        {
            id: 1,
            nombre: "Excelsior",
            direccion: "Jirón de la Unión 780 - Lima",
            telefono: "714-1865 anexo 865",
            imagen: "img/cine/1.1.jpg"
        },
        {
            id: 2,
            nombre: "Benavides",
            direccion: "Av. Benavides 1234 - Miraflores",
            telefono: "714-9999",
            imagen: "img/cine/2.1.jpg"
        }
    ];

    let html = '<br/><h1>Nuestros Cines</h1><br/>';
    cines.forEach(cine => {
        html += `
        <div class="contenido-cine">
            <img src="${cine.imagen}" width="227" height="170"/>
            <div class="datos-cine">
                <h4>${cine.nombre}</h4><br/>
                <span>${cine.direccion}<br/><br/>Teléfono: ${cine.telefono}</span>
            </div>
            <br/>
            <a href="cine.html?id=${cine.id}">
                <img src="img/varios/ico-info2.png" width="150" height="40"/>
            </a>
        </div>
        `;
    });

    container.innerHTML = html;
});