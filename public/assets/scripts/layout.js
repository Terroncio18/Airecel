const toggleMenuBtn = document.getElementById('toggleMenuBtn');
const fullScreenMenu = document.getElementById('fullScreenMenu');
const menuAddress = document.getElementById('menu-addres');
const bookingAddress = document.getElementById('booking-addres');

// Función para obtener la posición del botón
function getMenuOrigin() {
    const rect = toggleMenuBtn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    return { x, y };
}

// Función para actualizar las variables CSS con la posición del botón
function updateMenuOrigin() {
    const { x, y } = getMenuOrigin();
    fullScreenMenu.style.setProperty('--menu-origin-x', `${x}px`);
    fullScreenMenu.style.setProperty('--menu-origin-y', `${y}px`);
}

// Función para abrir o cerrar el menú
function toggleMenu() {
    // Si el menú ya está abierto, cerrarlo
    if (fullScreenMenu.classList.contains('open')) {
        updateMenuOrigin();  // Actualiza la posición para el cierre
        fullScreenMenu.classList.add('closing');
        fullScreenMenu.classList.remove('open');
    } else {
        updateMenuOrigin();  // Actualiza la posición para la apertura
        fullScreenMenu.classList.add('open');
        fullScreenMenu.classList.remove('closing');
    }
    toggleMenuBtn.classList.toggle('open');
    toggleMenuBtn.classList.toggle('close');
    
    menuAddress.classList.toggle('close');
    bookingAddress.classList.toggle('close');
}

// Evento para el botón toggle
toggleMenuBtn.addEventListener('click', toggleMenu);

// Cerrar el menú si se hace clic fuera de él
window.addEventListener('click', (e) => {
    if (e.target === fullScreenMenu) {
        toggleMenu();  // Llama a la función para cerrar el menú
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const flagsElements = document.querySelectorAll(".flags, .flags-sm");
    let currentLang = {};

    const changeLanguage = async (language) => {
        try {
            const response = await fetch(`/src/languages/${language}.json`);
            if (!response.ok) {
                throw new Error(`Error loading language: ${language}`);
            }

            currentLang = await response.json();
            AddText();

            // Guardar el idioma seleccionado en localStorage
            localStorage.setItem("preferredLanguage", language);
        } catch (error) {
            console.error("Failed to load language:", error);
        }
    };

    // Recuperar el idioma guardado en localStorage o usar "es" por defecto
    const savedLanguage = localStorage.getItem("preferredLanguage") || "es";
    changeLanguage(savedLanguage);

    flagsElements.forEach(flagsContainer => {
        flagsContainer.addEventListener("click", (e) => {
            const clickedElement = e.target.closest(".flags__item"); // Asegura que el clic sea en una bandera

            if (clickedElement) {
                const language = clickedElement.dataset.language || "es"; // Obtiene el idioma o usa "es" por defecto
                changeLanguage(language);
            }
        });
    });

    // Función para actualizar el texto en la página
    function AddText() {
        const navContainer = document.getElementById("nav-container-sm");
        if (navContainer && menuAddress && bookingAddress) {
            menuAddress.textContent = currentLang.header.menu;
            bookingAddress.textContent = currentLang.header.booking;

            // Crear un div que contendrá todos los elementos de navegación
            const newDiv = document.createElement('div');
            newDiv.classList.add('nav-container-dynamic'); // Le damos una clase a este nuevo div

            // Iteramos sobre las claves de currentLang.header
            Object.keys(currentLang.header).forEach(key => {
                // Crear un nuevo elemento de tipo <a> para cada clave
                const navAddress = document.createElement('a');
                navAddress.classList.add('nav-address-sm');
                navAddress.classList.add('kurale');
                navAddress.classList.add('nav-address');
                navAddress.textContent = currentLang.header[key];


                // Agregar el nuevo enlace al nuevo div
                newDiv.appendChild(navAddress);
            });

            // Finalmente, agregar el nuevo div al contenedor principal
            navContainer.innerHTML = '';
            navContainer.appendChild(newDiv);
        }
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll("#section1 .bg-image");
    let index = 0;

    function changeBackground() {
        images.forEach(img => img.classList.remove("active"));
        images[index].classList.add("active");
        index = (index + 1) % images.length;
    }

    // Mostrar la primera imagen de inmediato
    images[0].classList.add("active");

    // Cambiar imágenes cada 5 segundos
    setInterval(changeBackground, 5000);
});
