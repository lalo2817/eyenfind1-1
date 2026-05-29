document.addEventListener("DOMContentLoaded", () => {
  
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);

    const messageInput = document.getElementById("messageInput");
    const sendBtn = document.getElementById("sendBtn");
    const chatMessages = document.getElementById("chatMessages");
    

    const interfaceContainer = document.getElementById("interfaceContainer");
    const openChatBtn = document.getElementById("openChatBtn");
    const backToChatsBtn = document.getElementById("backToChatsBtn");



    function mostrarListaChats() {
        interfaceContainer.classList.remove("view-messages");
        interfaceContainer.classList.add("view-chats");
    }

    function abrirVentanaConversacion() {
        interfaceContainer.classList.remove("view-chats");
        interfaceContainer.classList.add("view-messages");
        
        
        setTimeout(() => {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 50);

        
        if (window.innerWidth <= 768) {
            history.pushState({ vista: "chat_activo" }, "");
        }
    }

  
    if (openChatBtn) {
        openChatBtn.addEventListener("click", abrirVentanaConversacion);
    }

   
    if (backToChatsBtn) {
        backToChatsBtn.addEventListener("click", (e) => {
            e.stopPropagation(); 
           
            if (window.history.state && window.history.state.vista === "chat_activo") {
                window.history.back();
            } else {
                mostrarListaChats();
            }
        });
    }

  
    window.addEventListener("popstate", (event) => {
       
        if (interfaceContainer.classList.contains("view-messages")) {
            mostrarListaChats();
        }
    });


   
    if (messageInput && chatMessages) {
        messageInput.addEventListener("focus", () => {
           
            setTimeout(() => {
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 150);
        });
    }

    const searchInput = document.querySelector('.search-box-premium input');
    if (searchInput) {
        searchInput.addEventListener("focus", () => {
          
            if (window.innerWidth <= 768) {
                window.scrollTo(0, 0);
            }
        });
    }



    function sendMessage() {
        const messageText = messageInput.value.trim();
        
        if (messageText !== "") {
            const msgRow = document.createElement("div");
            msgRow.classList.add("msg-row", "outgoing-row");

            const msgBubble = document.createElement("div");
            msgBubble.classList.add("msg-bubble-premium");

            const textParagraph = document.createElement("p");
            textParagraph.textContent = messageText;

            const timestamp = document.createElement("span");
            timestamp.classList.add("msg-timestamp");
            
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            timestamp.textContent = `${hours}:${minutes}`;

            msgBubble.appendChild(textParagraph);
            msgBubble.appendChild(timestamp);
            msgRow.appendChild(msgBubble);
            chatMessages.appendChild(msgRow);

            messageInput.value = "";

          
            chatMessages.scrollTo({
                top: chatMessages.scrollHeight,
                behavior: 'smooth'
            });
        }
    }

    sendBtn.addEventListener("click", sendMessage);
    messageInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            sendMessage();
        }
    });
});