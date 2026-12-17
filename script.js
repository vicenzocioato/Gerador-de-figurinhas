const bandeira = document.getElementById("bandeira")
const linhas = document.querySelectorAll(".linha")

// ---------- Cada faixa: texto, cor do texto, cor da faixa e esconder ----------
linhas.forEach(linha => {
  const faixa = document.getElementById(linha.dataset.faixa)
  const texto = linha.querySelector(".texto")
  const corTexto = linha.querySelector(".cor-texto")
  const corFaixa = linha.querySelector(".cor-faixa")
  const olho = linha.querySelector(".olho")
  const nome = texto.getAttribute("aria-label").replace("Texto ", "")

  const aplicar = () => {
    faixa.textContent = texto.value.toUpperCase()
    faixa.style.color = corTexto.value
    faixa.style.backgroundColor = corFaixa.value
  }

  texto.addEventListener("input", aplicar)
  corTexto.addEventListener("input", aplicar)
  corFaixa.addEventListener("input", aplicar)

  olho.addEventListener("click", () => {
    const escondida = faixa.classList.toggle("oculta")
    linha.classList.toggle("off", escondida)

    const icone = olho.querySelector("i")
    icone.classList.toggle("fa-eye", !escondida)
    icone.classList.toggle("fa-eye-slash", escondida)

    const acao = escondida ? "Mostrar" : "Esconder"
    olho.setAttribute("aria-label", `${acao} faixa ${nome}`)
    olho.title = `${acao} faixa`

    atualizarBotoes()
  })

  aplicar()
})

// Sempre fica pelo menos uma faixa visível
function atualizarBotoes() {
  const visiveis = bandeira.querySelectorAll(".faixa:not(.oculta)")
  linhas.forEach(linha => {
    const faixa = document.getElementById(linha.dataset.faixa)
    const olho = linha.querySelector(".olho")
    olho.disabled = visiveis.length === 1 && !faixa.classList.contains("oculta")
  })
}
atualizarBotoes()

// ---------- Tamanho do texto ----------
const number = document.getElementById("number")

const aplicarTamanho = () => {
  bandeira.style.fontSize = (Number(number.value) || 0) + "pt"
}
number.addEventListener("input", aplicarTamanho)
aplicarTamanho()

// ---------- Contorno do texto ----------
const contorno = document.getElementById("contorno")
contorno.addEventListener("change", () => {
  bandeira.classList.toggle("com-contorno", contorno.checked)
})

// ---------- Download ----------
const botao = document.getElementById("download")

botao.addEventListener("click", () => {
  html2canvas(bandeira, { scale: 2 }).then(canvas => {
    const link = document.createElement("a")
    link.download = "bandeira.png"
    link.href = canvas.toDataURL("image/png")
    link.click()
  })
})