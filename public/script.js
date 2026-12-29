// Procura o formulario na pagina e guarda a variavel "formulario"
const formulario = document.querySelector('form')

//Formulario enviado, roda o que esta entre o { }
formulario.addEventListener('submit', async (event) => {
    event.preventDefault() // não recarrega a pagina

    // pega o que foi digitado nos campos
    const nome = document.querySelector('#dados_nome').value
    const senha = document.querySelector('#dados_senha').value

    // envia os dados para o servidor em JSON
    const resposta = await fetch('/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // "username" e "senha" são os nomes que o index.js espera
        body: JSON.stringify({ username: nome, senha: senha })
    })

    // verifica se o servidor aceitou
    if (resposta.ok) {
        alert('Deu certo!')
    } else {
        // quando dá erro, o servidor responde um JSON com a mensagem em "erro"
        const dados = await resposta.json()
        alert(dados.erro)
    }
})
