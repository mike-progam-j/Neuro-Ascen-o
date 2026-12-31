
const express = require('express')
const app = express()
const path = require('path')

app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))

app.post('/account', (req, res)=>{

	//pegando os dados da conta do cliente
	const dados = req.body

	//os dados só tem 2 informações, o nome e a senha, se tiver algo a mais na variavel dados vai retornar o erro 400
	if(Object.keys(dados).length > 2){return res.status(400).json({erro: "dados invalidos"})}

	//aqui é um codigo pra verificar se o nome ou senha estao vazios, e logo em seguida se
	//o nome do usuario começa com espaço ou varios espaços consecutivos

	function verificacao(str){
		for(let i = 0; i<Object.keys(str).length; i++){
			if(str[i]==="/" || str[i] === "\\"){return res.status(400).json({erro:  "não use os caracteres '/' e '\\'"})}
		}
	}
	verificacao(dados.username)
	if(!dados.username || !dados.senha){return res.status(400).json({erro: "preencha os dados do formulário"})}

	console.log(dados)
	res.status(200).send("sucess")
})

app.listen(3000, ()=>{console.log("http://localhost:3000/")})
