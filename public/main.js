
function menu(id, classe, number, gambiarra){
	let menu = document.createElement("div")
	menu.id = id
	document.body.appendChild(menu)

	if(gambiarra == !0){
		document.querySelector("#in-menu").hidden = true
		menu.addEventListener('click', ()=>{see()})
	}
	let n = 0
	while(n<number){
		let traco = document.createElement("div")
		traco.classList.add(classe)
		menu.appendChild(traco); n++
}
}
let onoff = true
function see(){
	const a = document.querySelector("#in-menu")
	a.classList.toggle('ativo', onoff)
	onoff = !onoff
}

menu("in-menu", "in-menu", 3, false)
menu("menu", "menu", 3, true)


