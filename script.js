const num1 = document.getElementById('numero1')
const num2 = document.getElementById('numero2')

const resultado = document.getElementById('resultado')

const somar = () => {
    return a + b
}

const soma = document.getElementById('somar')
soma.addEventListener('click', () => {
    const a = Number(num1.value)
    const b = Number(num2.value)

    resultado.innerText = `${a + b}`
})

module.exports = { somar }