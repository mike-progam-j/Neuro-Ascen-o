// apenas pegando os items da pagina
const titulo = document.getElementById("questoes")
const enunciado = document.getElementById("texto_enunciado")
const botao = document.getElementById("botao")
const caixa_resposta = document.getElementById("dados_resposta")
// aqui: criando variaveis globais que serao utilizadas recorrentemente
let questoes = 0
let resposta = 0
// funcao usada pra gerar o jogo
function novo_jogo() {
    questoes++ // adiciona mais de questoes feitas
    titulo.textContent = `Questão ${questoes}` // atualiza para o usuario saber em qual questao esta
    let a = Math.floor((Math.random() * 50)+1); // apenas randomizando os numeros
    let b = Math.floor((Math.random() * 10)+1);
    let operador = Math.floor(Math.random() * 2); // randomizando o operador
    let temp = 1
    if( operador === 1) {
        operador = "+"
    } else {
        operador = "-"
        temp = -1
    }
    resultado = a + (b*temp) // guardando o resultado
    enunciado.textContent = `${a} ${operador} ${b} = ?` // o enunciado
}
novo_jogo();
botao.addEventListener("click", () => {
    let resposta = caixa_resposta.value.trim(); // pega os dados da caixa de texto
    if (!resposta){ // verifica se os dados sao vazios
        alert("digte um numero por favor")
        return;
    }
    resposta = Number(resposta);
    if (Number.isNaN(resposta)) { // verifica se os dados possui caracteres
        alert("Digite um número válido");
        return
    }
    if(resposta == resultado){ // verifica se os dados correspondem o resultado
        alert("voce conseguiu")
        caixa_resposta.value = ""
        novo_jogo()
    } else {
        alert("voce errou")
        caixa_resposta.value = ""
    }
})
