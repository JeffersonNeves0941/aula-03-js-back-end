/******************************************************************************
 * objetivo criar uma aplicação que realiza calculos de juros utilizando funcoes para modularizar o codigo
 * autor ryan alcantara
 * data 11/02/2026
 * versao 1.0
 * 
 * 
 * 
 * 
 *****************************************************************************/

const readline = require('readline')

const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question('Digite o nome do cliente:', function(nome){
    let nomeCliente = nome

    entradaDeDados.question('Digite o nome do produto:', function(produto){
        let nomeProduto = produto

        entradaDeDados.question('Qual é o valor da compra:', function(valor){
            let valorCompra = valor

            entradaDeDados.question('Digite o valor da taxa de juros:', function(taxa){
                let taxaJuros = taxa

                entradaDeDados.question('Digite a qntd de parcelas:', function(parcelas){
                    let qtdParcelas = parcelas

                    let montante = calcularJurosCompostos(valorCompra, taxaJuros, qtdParcelas)

                    if(montante){
                        console.log('O valor final é:' + montante)   
                    }else{
                        console.log('ERRO Nao foi possivel processar o calculo')
                        entradaDeDados.close
                    }

                   
                })
            })
        })
    })
})

function calcularPercentual (numero){
    let numeroPercentual = Number(numero)

    if(numero == '' || numero <=0 || isNaN(numero)){
        return false
    }else{
        let percentual = numeroPercentual / 100

        return Number (percentual.toFixed(2))

    }
    
    
    
}
function calcularJurosCompostos(valor, taxa, parcelas){
    let valorPrincipal = Number (valor)
    let taxaJuros = Number (taxa)
    let qtdParcelas = Number (parcelas)

    if(valor == '' || isNaN(valor) || valor <=0 || parcelas == '' || parcelas <=0 || isNaN(parcelas)){
        return false
    }else{

    }

    let percentual = calcularPercentual(taxaJuros)

    if(percentual){
        let montante = valorPrincipal * ((1 + percentual) ** qtdParcelas)
        return Number(montante.toFixed(2))
    }else{
        return false
    }
}