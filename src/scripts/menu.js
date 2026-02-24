document.addEventListener('languageChanged', (event) => {
       // Llamamos a la función updateContent para actualizar el contenido en la página
    console.log("MenuJs recibe languageChanged para el idioma:", event.detail.language); // Este log también imprime el idioma recibido.

    updateContent(event.detail.language); // Llamamos a la función para actualizar el contenido.
});