document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('contenido-interno');
    const peliculas = [
        { id: 1,
          titulo: "Jumanji: En la Selva",
          resumen: "Remake de la película homónima de 1995...",
          imagen: "img/pelicula/1.jpg" },
        { id: 2,
          titulo: "Django 2: Sangre de mi sangre",
          resumen: "La continuación del drama criminal peruano de Django...",
          imagen: "img/pelicula/2.jpg" },
        { id: 3, 
          titulo: "La noche del demonio: La última llave",
          resumen: "La parapsicóloga Elise vuelve a su casa de infancia llena de terror...",
          imagen: "img/pelicula/3.jpg" },
        { id: 4, 
          titulo: "Paddington 2",
          resumen: "El oso Paddington acusado injustamente debe limpiar su nombre...",
          imagen: "img/pelicula/4.jpg" },
        { id: 5, 
          titulo: "Vikingos",
          resumen: "Historias de guerreros nórdicos llenos de batallas...",
          imagen: "img/pelicula/5.jpg" },
        { id: 6, 
          titulo: "La maldición de la casa Winchester",
          resumen: "Una mansión embrujada y un pasado maldito...",
          imagen: "img/pelicula/6.jpg"
        },
        { id: 7,
          titulo: "No te pierdas el Clímax",
          resumen: "Bailarines atrapados en un caos psicodélico...",
          imagen: "img/pelicula/7.jpg" },
        { id: 8,
          titulo: "15:17 From a Paris",
          resumen: "Tres amigos enfrentan un atentado real en un tren...",
          imagen: "img/pelicula/8.jpg" },
        { id: 9,
          titulo: "El despertar de los muertos vivientes",
          resumen: "Zombis clásicos invaden nuevamente el mundo...",
          imagen: "img/pelicula/9.jpg" },
        { id: 10,
          titulo: "Locos de Amor 2",
          resumen: "Comedia peruana divertida con mucho sentimiento...",
          imagen: "img/pelicula/10.jpg" },
        { id: 11,
          titulo: "Black Panther",
          resumen: "El rey de Wakanda lucha por su legado y su pueblo...",
          imagen: "img/pelicula/11.jpg" },
        { id: 12,
          titulo: "La forma del agua",
          resumen: "Amor entre humano y criatura en plena Guerra Fría...",
          imagen: "img/pelicula/12.jpg" },
        { id: 13,
          titulo: "El cavernícola",
          resumen: "Animación sobre la vida en la prehistoria llena de humor...",
          imagen: "img/pelicula/13.jpg" },
        { id: 14,
          titulo: "Leatherface",
          resumen: "Origen sangriento del mítico asesino de Texas...",
          imagen: "img/pelicula/14.jpg" },
        { id: 15,
          titulo: "Operación Red Sparrow",
          resumen: "Una espía rusa atrapada entre dos mundos peligrosos...",
          imagen: "img/pelicula/15.jpg" },
        { id: 16,
          titulo: "Una Jungla de Locura",
          resumen: "Animales alocados enfrentan una misión imposible...",
          imagen: "img/pelicula/16.jpg" },
        { id: 17,
          titulo: "ATULADO",
          resumen: "Drama local sobre la lucha diaria y la esperanza...",
          imagen: "img/pelicula/17.jpg" },
        { id: 18,
          titulo: "Titanes del Pacífico: La Insurrección",
          resumen: "Los Jaegers vuelven a luchar contra monstruos gigantes...",
          imagen: "img/pelicula/18.jpg" },
        { id: 19,
          titulo: "Mazinger Z: INFINITY",
          resumen: "El robot clásico regresa en una nueva crisis global...",
          imagen: "img/pelicula/19.jpg" },
        { id: 20,
          titulo: "Rascacielos: Rescate en las alturas",
          resumen: "Un héroe debe salvar a su familia en un edificio en llamas...",
          imagen: "img/pelicula/20.jpg" }
    ];

    let html = `<br/><h1>Cartelera</h1><br/>`;

    peliculas.forEach(peli => {
        html += `
        <div class="contenido-pelicula">
            <div class="datos-pelicula">
                <h2>${peli.titulo}</h2><br/>
                <p>${peli.resumen}</p><br/>
                <div class="boton-pelicula"> 
                    <a href="pelicula.html?id=${peli.id}">
                        <img src="img/varios/btn-mas-info.jpg" width="120" height="30" alt="Ver info"/>
                    </a>
                </div>
            </div>
            <img src="${peli.imagen}" width="160" height="226"/><br/><br/>
        </div>
        `;
    });

    container.innerHTML = html;
});