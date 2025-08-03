document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('contenido-interno');
    const params = new URLSearchParams(window.location.search);
    const peliId = parseInt(params.get("id"));

    const peliculas = {
        1: {
            titulo: "Jumanji: En la Selva",
            descripcion: "Jumanji, cuenta la historia de cuatro estudiantes de secundaria que, mientras están castigados, descubren una vieja consola de videojuegos con el juego Jumanji. Al elegir sus avatares, son absorbidos al mundo del juego, convirtiéndose en sus personajes adultos. Ahora, atrapados en la jungla, deben superar los desafíos del juego para regresar al mundo real, aprendiendo sobre sí mismos y descubriendo lo que le sucedió a Alan Parrish 20 años antes. ",
            director: "Jake Kasdan",
            reparto: "Dwayne Johnson, Jack Black, Kevin Hart, Karen Gillan",
            estreno: "20 de Diciembre de 2017",
            genero: "Aventura comedia",
            trailer: "https://www.youtube.com/embed/2QKg5SZ_35I",
            imagen: "img/pelicula/1.jpg"
        },
        2: {
            titulo: "Django 2: Sangre de mi sangre",
            descripcion: "Django: Sangre de mi Sangre es una secuela peruana que sigue a Django, interpretado por Giovanni Ciccia, después de salir de prisión tras 15 años. La trama se centra en su lucha por reintegrarse a la sociedad y recuperar a su familia, enfrentándose a un mundo criminal más hostil y a enemigos del pasado. ",
            director: "Aldo Salvini",
            reparto: "Giovanni Ciccia, Aldo Miyashiro, Melania Urbina, Sergio Galliani, Tatiana Astengo",
            estreno: "25 de Enero de 2018 (Perú)",
            genero: "Acción / Drama",
            trailer: "https://www.youtube.com/watch?v=fvyjrrPNeHU&ab_channel=ChristianFresh007", 
            imagen: "img/pelicula/2.jpg"
        },
        3: {
            titulo: "La noche del demonio: La última llave",
            descripcion: "En el año 1953, Elise Rainier, una prestigiosa parapsicóloga, y su equipo se desplazan a Nuevo México para investigar los fenómenos que ocurren en la casa en la que ella creció. Elise deberá enfrentarse a su mayor miedo: el demonio que sin querer liberó en el pasado.",
            director: "Adam Robitel",
            reparto: "Lin Shaye, Leigh Whannell, Angus Sampson, Spencer Locke, Caitlin Gerard",
            estreno: "5 de Enero de 2018 (EEUU)",
            genero: "Terror sobrenatural",
            trailer: "#",
            imagen: "img/pelicula/3.jpg"
        },
        4: {
            titulo: "Paddington 2",
            descripcion: "El oso Paddington vive feliz en Londres junto la familia Brown y a todos los amigos que ha ido haciendo desde que llegó de Perú. Con motivo del centésimo cumpleaños de su querida tía Lucy, acepta una serie de trabajos para ahorrar dinero y comprarle un libro. Sin embargo, cuando se entera de que alguien ha robado el libro de la tienda de antigüedades en la que se encontraba, se embarca en una aventura para recuperarlo a tiempo.",
            director: "Paul King",
            reparto: "voz de Ben Whishaw, Sally Hawkins, Hugh Grant, Hugh Bonneville",
            estreno: "10 de Noviembre de 2017",
            genero: "Familiar / Comedia",
            trailer: "#",
            imagen: "img/pelicula/4.jpg"
        },
        5: { 
            titulo: "Vikingos", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/5.jpg" 
        },
        6: { 
            titulo: "La maldición de la casa Winchester", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/6.jpg" 
        },
        7: { 
            titulo: "No te pierdas el Clímax", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/7.jpg" 
        },
        8: { 
            titulo: "15:17 From a Paris", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/8.jpg" 
        },
        9: { 
            titulo: "El despertar de los muertos vivientes", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/9.jpg" 
        },
        10: {
            titulo: "Locos de Amor 2",
            descripcion: "Una comedia musical romántica que sigue a varios personajes...",
            director: "Frank Pérez-Garland",
            reparto: "Carlos Alcántara, Vanessa Saba, Johanna San Miguel",
            estreno: "8 de Febrero del 2018",
            genero: "Comedia",
            trailer: "https://www.youtube.com/embed/v3fspveODBI",
            imagen: "img/pelicula/10.jpg"
        },
        11: { 
            titulo: "Black Panther", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/11.jpg" 
        },
        12: { 
            titulo: "La forma del agua", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/12.jpg" 
        },
        13: { 
            titulo: "El cavernícola", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/13.jpg" 
        },
        14: { 
            titulo: "Leatherface", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/14.jpg" 
        },
        15: { 
            titulo: "Operación Red Sparrow", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/15.jpg" 
        },
        16: { 
            titulo: "Una Jungla de Locura", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/16.jpg" 
        },
        17: { 
            titulo: "ATULADO", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/17.jpg" },
        18: { 
            titulo: "Titanes del Pacífico: La Insurrección", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/18.jpg" },
        19: { 
            titulo: "Mazinger Z: INFINITY", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", estreno: "...", genero: "...", trailer: "#", imagen: "img/pelicula/19.jpg" },
        20: { 
            titulo: "Rascacielos: Rescate en las alturas", 
            descripcion: "...", 
            director: "...", 
            reparto: "...", 
            estreno: "...", 
            genero: "...", 
            trailer: "#", 
            imagen: "img/pelicula/20.jpg" }
    };

    const peli = peliculas[peliId];

    if (!peli) {
        container.innerHTML = "<h2>Película no encontrada</h2>";
        return;
    }

    container.innerHTML = `
        <br/><h1>${peli.titulo}</h1><br/>
        <div class="contenido-pelicula">
            <div class="datos-pelicula">
                <p>${peli.descripcion}</p><br/>
                <div class="tabla">
                    <div class="fila"><div class="celda-titulo">Director:</div><div class="celda">${peli.director}</div></div>
                    <div class="fila"><div class="celda-titulo">Reparto:</div><div class="celda">${peli.reparto}</div></div>
                    <div class="fila"><div class="celda-titulo">Estreno:</div><div class="celda">${peli.estreno}</div></div>
                    <div class="fila"><div class="celda-titulo">Género:</div><div class="celda">${peli.genero}</div></div>
                </div>
            </div>
            <img src="${peli.imagen}" width="160" height="226"><br/><br/>
        </div>
        <div class="pelicula-video">
            <iframe width="580" height="400" src="${peli.trailer}" frameborder="0" allowfullscreen></iframe>
        </div>
    `;
});