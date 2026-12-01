const tabs = document.querySelectorAll(".tab");
const tools = document.querySelectorAll(".tool");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tools.forEach((tool) => tool.classList.remove("active"));

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    document.getElementById(tab.dataset.tool).classList.add("active");
  });
});

function showResult(form, message, isError = false) {
  const output = form.querySelector(".result");
  output.textContent = message;
  output.classList.add("visible");
  output.classList.toggle("error", isError);
}

document.getElementById("imc").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const peso = Number(document.getElementById("peso").value);
  const altura = Number(document.getElementById("altura").value);

  if (!peso || !altura || peso <= 0 || altura <= 0) {
    showResult(form, "Informe peso e altura válidos.", true);
    return;
  }

  const imc = peso / (altura * altura);
  let classificacao = "Obesidade grau III";

  if (imc < 18.5) classificacao = "Abaixo do peso";
  else if (imc < 25) classificacao = "Peso normal";
  else if (imc < 30) classificacao = "Sobrepeso";
  else if (imc < 35) classificacao = "Obesidade grau I";
  else if (imc < 40) classificacao = "Obesidade grau II";

  showResult(form, `Seu IMC é ${imc.toFixed(1)} - ${classificacao}.`);
});

document.getElementById("idade").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const valor = document.getElementById("nascimento").value;

  if (!valor) {
    showResult(form, "Informe sua data de nascimento.", true);
    return;
  }

  const nascimento = new Date(`${valor}T00:00:00`);
  const hoje = new Date();

  if (nascimento > hoje) {
    showResult(form, "A data de nascimento não pode ser futura.", true);
    return;
  }

  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const aniversario = new Date(hoje.getFullYear(), nascimento.getMonth(), nascimento.getDate());
  if (hoje < aniversario) idade -= 1;

  showResult(form, `Você tem ${idade} ${idade === 1 ? "ano" : "anos"}.`);
});

document.getElementById("gorjeta").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const conta = Number(document.getElementById("conta").value);
  const porcentagem = Number(document.getElementById("porcentagem").value);

  if (!conta || conta <= 0 || porcentagem < 0) {
    showResult(form, "Informe um valor e uma porcentagem válidos.", true);
    return;
  }

  const gorjeta = conta * (porcentagem / 100);
  const total = conta + gorjeta;
  const moeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  showResult(form, `Gorjeta: ${moeda.format(gorjeta)} | Total: ${moeda.format(total)}`);
});
