function calcularRank(vitorias, derrotas) {

    
    let saldoVitorias = vitorias - derrotas;

   
    let nivel = "5";

    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }

    
    return { saldoVitorias, nivel };
}

let resultado = calcularRank(80, 20);

console.log("O herói tem saldo de " + resultado.saldoVitorias + 
            " e está no nível " + resultado.nivel);

