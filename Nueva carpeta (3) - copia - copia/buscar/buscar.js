document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("search-input");
    const searchButton = document.getElementById("search-button");
    const notificationContainer = document.getElementById("notification-container");

    
    function ejecutarBusqueda() {
        const query = searchInput.value.trim();

      
        if (query === "") {
            const bar = document.querySelector(".search-bar-container");
            bar.style.animation = "shake 0.4s ease";
            setTimeout(() => bar.style.animation = "", 400);
            return;
        }

       
        searchButton.style.transform = "scale(0.9) rotate(15deg)";
        setTimeout(() => {
            searchButton.style.transform = "";
        }, 200);

       
        mostrarNotificacion(`Se encontraron los resultados para: "${query.toUpperCase()}"`);
        
       
        searchInput.value = "";
    }

   
    function mostrarNotificacion(mensaje) {
        // Creamos el elemento en el aire
        const toast = document.createElement("div");
        toast.classList.add("toast-notification");
        toast.innerText = mensaje;

       
        notificationContainer.appendChild(toast);

       
        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform = "translateY(20px) scale(0.9)";
            setTimeout(() => {
                toast.remove();
            }, 500); 
        }, 3500);
    }

   
    searchButton.addEventListener("click", ejecutarBusqueda);

    
    searchInput.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            ejecutarBusqueda();
        }
    });
});