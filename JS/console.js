// cards
const personagens = [
    { nome: "Monkey D. Luffy", imagem: "CSS/luffy.jpeg" },
    { nome: "Roronoa Zoro", imagem: "CSS/zoro.jfif" },
    { nome: "Nami", imagem: "CSS/nami.jfif" },
    { nome: "Sanji", imagem: "CSS/sanji.jfif" },
    { nome: "Trafalgar Law", imagem: "CSS/law.jfif" },
    { nome: "Portgas D. Ace", imagem: "CSS/ace.jfif" },
    { nome: "Shanks", imagem: "CSS/shanks.jfif" },
    { nome: "Nico Robin", imagem: "CSS/robin.jfif" },
    { nome: "Marshall D. Teach", imagem: "CSS/teach.jfif" },
    { nome: "Gol D. Roger", imagem: "CSS/roger.jfif" }
];

const track = document.querySelector('.carrossel-track');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let currentIndex = 0;

// slides
personagens.forEach(personagem => {
    const slide = document.createElement('div');
    slide.classList.add('carrossel-slide');

    slide.innerHTML = `
        <img src="${personagem.imagem}" alt="${personagem.nome}">
        <h3>${personagem.nome}</h3>
    `;

    track.appendChild(slide);
});

function updateCarrossel() {
    track.style.transform = `translateX(-${currentIndex * 501}px)`;
}

nextBtn.addEventListener('click', () => {
    currentIndex++;
    if (currentIndex >= personagens.length) {
        currentIndex = 0;
    }
    updateCarrossel();
});

prevBtn.addEventListener('click', () => {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = personagens.length - 1;
    }
    updateCarrossel();
});