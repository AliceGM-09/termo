const btnComecar = document.querySelector("#comecar")
const btnJogar = document.querySelector("#jogar")

let Psort = ""
let erro = 0
const maxerro = 6

const partesBoneco = ["cabeca","corpo", "braco-esq", "braco-dir", "perna-esq",  "perna-dir"]

const montarTabuleiro = (palavra) => {
    const ulLetras = document.querySelector(".tentativas")
    ulLetras.innerHTML = ""

    for(let i = 0; i < palavra.length; i++) {
        ulLetras.innerHTML += "<li></li>"
    }
}

const sortearPalavra = listaPalavras => {
    const totalPalavras = listaPalavras.length
    const numSorteio = Math.floor(Math.random() * totalPalavras)
    return listaPalavras[numSorteio]
}

btnComecar.addEventListener("click", () => {
    erro = 0
    Psort = sortearPalavra(palavras)
    montarTabuleiro(Psort)

    partesBoneco.forEach(parte => {
        document.querySelector(`#${parte}`).style.display = "none"
    })
    console.log(Psort)
})

btnJogar.addEventListener("click", () => {
    const input = document.querySelector("#entrada")
    const letra = input.value.toUpperCase()
    input.value = ""

    const liDoDOM = document.querySelectorAll(".tentativas li")

    let acertou = 0

    for(let i = 0; i < Psort.length; i++) {      
        if(Psort[i].toUpperCase() == letra) {
            liDoDOM[i].innerHTML = letra
            acertou++
        }
    }
    if(acertou == 0) {
        if(erro < maxErro) {
            document.querySelector(`#${partesBoneco[erro]}`).style.display = "block"
            erro++
        }
        if(erro == maxErros) {
            alert("Game Over! A palavra era: " + Psort)
        }
    }

    let venceu = 1
    for(let i = 0; i < liDoDOM.length; i++) {
        if(liDoDOM[i].innerHTML == "") {
            venceu = 0
        }
    }

    if(venceu == 1) {
        alert("Parabéns! Você venceu!")
    }
}
)