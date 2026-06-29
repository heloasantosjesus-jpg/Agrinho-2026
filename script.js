// Aguarda todo o HTML ser carregado antes de executar o script
document.addEventListener("DOMContentLoaded", function () {
    
    // --- 1. GERENCIAMENTO DO FORMULÁRIO DE CONTATO ---
    const form = document.getElementById("form-contato");
    const mensagemSucesso = document.getElementById("mensagem-sucesso");

    if (form) {
        form.addEventListener("submit", function (event) {
            // Impede o formulário de recarregar a página
            event.preventDefault();

            // Pega os valores digitados pelo usuário
            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const mensagem = document.getElementById("mensagem").value.trim();

            // Validação simples (garante que não enviou espaços vazios)
            if (nome === "" || email === "" || mensagem === "") {
                alert("Por favor, preencha todos os campos antes de enviar.");
                return;
            }

            // Cria a resposta de sucesso personalizada
            mensagemSucesso.innerHTML = `✨ Obrigado, ${nome}! Sua mensagem sobre o "Agro Forte, Futuro Sustentável" foi enviada com sucesso para o Agrinho 2026!`;
            mensagemSucesso.style.display = "block";
            mensagemSucesso.style.color = "#2C3E50";
            mensagemSucesso.style.backgroundColor = "#FFDE59"; // Amarelo do tema
            mensagemSucesso.style.padding = "15px";
            mensagemSucesso.style.borderRadius = "8px";
            mensagemSucesso.style.textAlign = "center";

            // Limpa os campos do formulário após o envio
            form.reset();

            // Faz a mensagem sumir depois de 5 segundos
            setTimeout(() => {
                mensagemSucesso.style.display = "none";
            }, 5000);
        });
    }

    // --- 2. ANIMAÇÃO DE APARIÇÃO AO ROLAR A PÁGINA (SCROLL EFFECTS) ---
    // Seleciona elementos que queremos animar
    const cards = document.querySelectorAll(".card");
    const itensTecnologia = document.querySelectorAll("#tecnologia ul li");

    // Função que verifica se o elemento está visível na tela
    const animarNoScroll = () => {
        const limiteVisualizacao = window.innerHeight * 0.85;

        // Anima os cards dos pilares
        cards.forEach(card => {
            const cardTopo = card.getBoundingClientRect().top;
            if (cardTopo < limiteVisualizacao) {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
                card.style.transition = "all 0.6s ease-out";
            }
        });

        // Anima os itens da lista de tecnologia
        itensTecnologia.forEach(item => {
            const itemTopo = item.getBoundingClientRect().top;
            if (itemTopo < limiteVisualizacao) {
                item.style.opacity = "1";
                item.style.transform = "translateX(0)";
                item.style.transition = "all 0.6s ease-out";
            }
        });
    };

    // Configuração inicial para os elementos começarem invisíveis/deslocados
    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
    });

    itensTecnologia.forEach(item => {
        item.style.opacity = "0";
        item.style.transform = "translateX(-20px)";
    });

    // Ativa a função quando a página carrega e quando o usuário roda o scroll
    window.addEventListener("scroll", animarNoScroll);
    animarNoScroll(); // Dispara uma vez no início caso haja algo já visível
});