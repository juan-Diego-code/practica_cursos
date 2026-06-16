const o = new Object()
o.firstName = "Juan"
o.lastName = "Cortés"
o.isTeaching = true
o.greet = function(){
    console.log('Hola Mundo')
}

console.log(o.firstName)

const nombre = document.getElementById('nombre')
const boton = document.getElementById('btn')
const resultado = document.getElementById('resultado')
const color = document.getElementById('color')

boton.addEventListener('click', function(){
    let valor = nombre.value;
    let colorValor = color.value;
    resultado.textContent = 'Hola '+ valor + ' tu color favorito es ' + colorValor;
})