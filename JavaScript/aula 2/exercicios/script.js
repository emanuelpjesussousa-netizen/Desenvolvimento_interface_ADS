// Exercício 1 — Par ou ímpar
document.getElementById("btnPar").addEventListener("click", function () {
  const texto = document.getElementById("numero").value.trim();
  const saida = document.getElementById("resPar");

  if (texto === "" || !Number.isInteger(Number(texto))) {
    saida.textContent = "Digite um número inteiro.";
    return;
  }

  const numero = Number(texto);
  if (numero % 2 === 0) {
    saida.textContent = numero + " é par.";
  } else {
    saida.textContent = numero + " é ímpar.";
  }
});

// Exercício 2 — Desconto
document.getElementById("btnDesconto").addEventListener("click", function () {
  const texto = document.getElementById("compra").value.trim();
  const saida = document.getElementById("resDesconto");

  if (texto === "" || !Number.isFinite(Number(texto)) || Number(texto) < 0) {
    saida.textContent = "Digite um valor válido.";
    return;
  }

  const valor = Number(texto);
  let total = valor;

  if (valor >= 200) {
    total = valor - (valor * 0.10);
  }

  saida.textContent = "Total: R$ " + total.toFixed(2);
});

// Exercício 3 — Acesso
document.getElementById("btnAcesso").addEventListener("click", function () {
  const idade = Number(document.getElementById("idadeAcesso").value);
  const cadastroAtivo = document.getElementById("cadastro").checked;
  const saida = document.getElementById("resAcesso");

  if (idade >= 18 && cadastroAtivo) {
    saida.textContent = "Acesso permitido.";
  } else {
    saida.textContent = "Acesso negado.";
  }
});

// Exercício 4 — Saudação no DOM
document.getElementById("btnSaudacao").addEventListener("click", function () {
  const nome = document.getElementById("nome").value.trim();
  const saida = document.getElementById("resSaudacao");

  if (nome === "") {
    saida.textContent = "Preencha seu nome.";
  } else {
    saida.textContent = "Olá, " + nome + "!";
  }
});

// Exercício 5 — Classificação de temperatura
document.getElementById("btnTemperatura").addEventListener("click", function () {
  const texto = document.getElementById("temperatura").value.trim();
  const saida = document.getElementById("resTemperatura");

  if (texto === "" || !Number.isFinite(Number(texto))) {
    saida.textContent = "Digite uma temperatura válida.";
    return;
  }

  const temperatura = Number(texto);
  if (temperatura < 18) {
    saida.textContent = "Frio.";
  } else if (temperatura < 28) {
    saida.textContent = "Agradável.";
  } else {
    saida.textContent = "Quente.";
  }
});

// Exercício 6 — Desafio de validação: mostra qual nota está inválida
document.getElementById("btnNotas").addEventListener("click", function () {
  const textos = [
    document.getElementById("nota1").value.trim(),
    document.getElementById("nota2").value.trim(),
    document.getElementById("nota3").value.trim()
  ];
  const saida = document.getElementById("resNotas");

  for (let i = 0; i < textos.length; i++) {
    const nota = Number(textos[i]);

    if (textos[i] === "") {
      saida.textContent = "A Nota " + (i + 1) + " está vazia.";
      return;
    }

    if (!Number.isFinite(nota) || nota < 0 || nota > 10) {
      saida.textContent = "A Nota " + (i + 1) + " está inválida.";
      return;
    }
  }

  const media = (Number(textos[0]) + Number(textos[1]) + Number(textos[2])) / 3;
  saida.textContent = "Notas válidas. Média: " + media.toFixed(2);
});
