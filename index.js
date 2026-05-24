// Desafio Classificador de Nivel de Hereoi

//Variaveis 
let nomeHeroi = "jubisCleiton"
let xpHeroi = 9.999

//classificação por estrutura de decisão (if/else if)
let nivel
if (xpHeroi <1.000) {
    nivel = "ferro"
} else if (xpHeroi >= 1001 && xpHeroi <= 2.000)  {
    nivel = "bronze"
} else if (xpHeroi >= 2001 && XpHeroi <= 5.000)  {
    nivel = "prata"
} else if ( xpHeroi >= 5001 && xpHeroi <= 7.000) {
    nivel = "ouro"
} else if ( xpHeroi >= 7001 && xpHeroi <= 8.000) {   
    nivel = "platina"
} else if ( xpHeroi >= 8001 && xpHeroi <= 9.000) {
    nivel = "ascendente"
} else if ( xpHeroi >= 9001 && xpHeroi <= 1.0000) {
    nivel = "imortal"
} else  {
    nivel = "radiante"
}

// Saída final
console.log(`O Heroi de nome ${nomeHeroi} está no nível de ${nivel}`)
