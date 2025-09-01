const nome = prompt ('Qual é o seu nome?')
const idade = prompt ('Qual é a sua idade?')
const linguagem = prompt ('Qual é a sua linguagem de programação você está estudando?')
const mensagem ('Olá ' + nome + ', você tem ' + idade + ' anos e já está aprendendo ' + linguagem + '!')

alert (mensagem)

const gosta = prompt ('Você gosta de estudar ' + linguagem + '? Responda com o número 1 para SIM ou 2 para NÃO.')
if (gosta == 1) {
    console.log('Muito bom! Continue estudando e você terá muito sucesso.')
}
else if (gosta == 2) {
    console.log('Ahh que pena... Já tentou aprender outras linguagens?')
}
