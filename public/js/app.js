const ulElement = document.querySelector(".content ul.demo");
const liElementCollection = ulElement.querySelectorAll("li");

liElementCollection.forEach((liElement) => {
    liElement.addEventListener("click", (event) => {
        const liElement = event.currentTarget;


        /** CODAR AQUI */
        const ulElement = document.querySelector(".content ul.demo");
        const liElementCollection = ulElement.querySelectorAll("li");

        liElementCollection.forEach((liElement) => {
            liElement.addEventListener("click", (event) => {
                const liElement = event.currentTarget;
            
                // 1. Remover a classe .selected de todos os itens da lista.
                liElementCollection.forEach((item) => {
                    item.classList.remove("selected");
                });
            
                // 2. Adicionar a classe .selected apenas ao item clicado.
                liElement.classList.add("selected");
            
            });
        });
    });
});