function corAleatoria() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function gradienteAleatorio() {
    const angulo = Math.floor(Math.random() * 360);
    const cor1 = corAleatoria();
    const cor2 = corAleatoria();
    return `linear-gradient(${angulo}deg, ${cor1}, ${cor2})`;
}

const botao_click = document.querySelector('#colorButton');

botao_click.addEventListener("click", () => {
    console.log("Clicou no botão");
    document.body.style.background = gradienteAleatorio();
    
})