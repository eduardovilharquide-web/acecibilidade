function aumentarFonte() {
    let texto = document.getElementById("texto");
    let estiloAtual = window.getComputedStyle(texto).fontSize;
    let tamanho = parseFloat(estiloAtual);
    texto.style.fontSize = (tamanho + 2) + "px";
}

function diminuirFonte() {
    let texto = document.getElementById("texto");
    let estiloAtual = window.getComputedStyle(texto).fontSize;
    let tamanho = parseFloat(estiloAtual);
    texto.style.fontSize = (tamanho - 2) + "px";
}

function alternarContraste() {
    document.body.classList.toggle("alto-contraste");
}
