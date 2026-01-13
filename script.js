// Animação ao rolar a página (Scroll Reveal)
window.addEventListener('scroll', reveal);

function reveal() {
    var reveals = document.querySelectorAll('.reveal');

    for (var i = 0; i < reveals.length; i++) {
        var windowheight = window.innerHeight;
        var revealtop = reveals[i].getBoundingClientRect().top;
        var revealpoint = 150;

        if (revealtop < windowheight - revealpoint) {
            reveals[i].classList.add('active');
        } else {
            reveals[i].classList.remove('active');
        }
    }
}

// Menu Mobile
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    // Animação do ícone do hambúrguer (opcional, se quiser mudar de ícone)
    hamburger.classList.toggle('toggle');
});

links.forEach(link => {
    link.addEventListener('click', () => {
         navLinks.classList.remove('nav-active');
    });
});


// Envio do Formulário para o Apps Script
const form = document.getElementById('contact-form');
const statusMsg = document.getElementById('form-status');

form.addEventListener('submit', e => {
    e.preventDefault();
    statusMsg.innerText = "Enviando dados, aguarde...";
    statusMsg.style.color = "#ffff00"; // Amarelo

    // --- IMPORTANTE: COLE A URL DO SEU APP SCRIPT AQUI ---
    const scriptURL = 'SUA_URL_DO_APPS_SCRIPT_AQUI'; 
    // ----------------------------------------------------

    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
        .then(response => {
            statusMsg.innerText = "Recebido! Entrarei em contato em breve.";
            statusMsg.style.color = "#00d2ff"; // Azul ciano
            form.reset();
        })
        .catch(error => {
            statusMsg.innerText = "Ops! Algo deu errado. Tente pelo WhatsApp.";
            statusMsg.style.color = "#ff0000"; // Vermelho
            console.error('Error!', error.message);
        });
});

// ... (código anterior do scroll e menu mobile) ...

// --- LÓGICA DO LIGHTBOX (GALERIA) ---

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close-lightbox');
// Seleciona todas as imagens dentro da grid de galeria
const galleryImages = document.querySelectorAll('.gallery-item img');

galleryImages.forEach(image => {
    image.addEventListener('click', () => {
        // Pega o SRC da imagem clicada
        const src = image.getAttribute('src');
        
        // Define no lightbox
        lightboxImg.setAttribute('src', src);
        
        // Mostra o lightbox
        lightbox.classList.add('active');
    });
});

// Fechar ao clicar no X
closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

// Fechar ao clicar fora da imagem (no fundo escuro)
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});