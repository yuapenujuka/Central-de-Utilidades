
function calcularDesconto() {

    // Receber os valores digitados
    let preco = Number(document.getElementById("preco").value);

    let desconto = Number(document.getElementById("desconto").value);

    // Verificar se os valores são válidos
    if (
        document.getElementById("preco").value === "" ||
        document.getElementById("desconto").value === "" ||
        preco <= 0 ||
        desconto < 0 ||
        desconto > 100
    ) {
        document.getElementById("resultado").innerHTML =
            "Preencha os dois campos. Digite um preço maior que zero e um desconto entre 0 e 100%.";
        return;
    }

    // Calcular o valor economizado
    let economia = preco * desconto / 100;

    // Calcular o preço final
    let valorFinal = preco - economia;

    // Mostrar os resultados
    document.getElementById("resultado").innerHTML =

        "<h3>Resultado do cálculo</h3>" +

        "<p>Preço original: R$ " + preco.toFixed(2) + "</p>" +

        "<p>Desconto aplicado: " + desconto + "%</p>" +

        "<p>Valor economizado: R$ " + economia.toFixed(2) + "</p>" +

        "<p>Preço final: R$ " + valorFinal.toFixed(2) + "</p>";
}

function calcularParcelas() {

    // Receber os valores digitados
    let valorTotal = Number(document.getElementById("valorTotal").value);

    let quantidade = Number(document.getElementById("quantidadeParcelas").value);

    // Verificar se os valores são válidos
    if (valorTotal <= 0 || !Number.isInteger(quantidade) || quantidade <= 0) {

        document.getElementById("resultadoParcelas").innerHTML =
            "Digite um valor maior que zero e uma quantidade de parcelas válida (número inteiro positivo).";

        return;
    }

    // Arredondar as parcelas regulares em centavos e ajustar a última
    let valorTotalCentavos = Math.round((valorTotal + Number.EPSILON) * 100);
    let valorParcelaCentavos = Math.round(valorTotalCentavos / quantidade);
    let valorUltimaParcelaCentavos =
        valorTotalCentavos - valorParcelaCentavos * (quantidade - 1);

    // Exibir o resultado
    document.getElementById("resultadoParcelas").innerHTML =

        "<h3>Resultado do cálculo</h3>" +

        "<p>Valor total da compra: R$ " + valorTotal.toFixed(2) + "</p>" +

        "<p>Quantidade de parcelas: " + quantidade + "</p>" +

        (quantidade === 1
            ? "<p>Valor da parcela: R$ " +
              (valorTotalCentavos / 100).toFixed(2) +
              "</p>"
            : "<p>Valor das primeiras " +
              (quantidade - 1) +
              " parcelas: R$ " +
              (valorParcelaCentavos / 100).toFixed(2) +
              "</p>" +
              "<p>Valor da última parcela: R$ " +
              (valorUltimaParcelaCentavos / 100).toFixed(2) +
              "</p>");
}
function simularInvestimento() {

    let inicial = Number(document.getElementById("investimentoInicial").value);
    let aporte = Number(document.getElementById("aporteMensal").value);
    let taxa = Number(document.getElementById("taxaMensal").value);
    let meses = Number(document.getElementById("periodo").value);

    if (
        document.getElementById("investimentoInicial").value === "" ||
        document.getElementById("aporteMensal").value === "" ||
        document.getElementById("taxaMensal").value === "" ||
        document.getElementById("periodo").value === "" ||
        !Number.isFinite(inicial) ||
        !Number.isFinite(aporte) ||
        !Number.isFinite(taxa) ||
        !Number.isInteger(meses) ||
        inicial < 0 ||
        aporte < 0 ||
        taxa < 0 ||
        meses <= 0
    ) {
        document.getElementById("resultadoInvestimento").innerHTML =
            "Preencha todos os campos corretamente. Utilize valores positivos ou zero e um período inteiro maior que zero.";
        return;
    }

    // Iniciar o saldo com o valor inicial
    let saldo = inicial;

    // Calcular a taxa em formato decimal
    let taxaDecimal = taxa / 100;

    // Calcular a evolução do investimento
    for (let i = 1; i <= meses; i++) {

        // Aplicar o rendimento mensal
        saldo = saldo * (1 + taxaDecimal);

        // Adicionar o aporte ao final do mês
        saldo = saldo + aporte;
    }

    // Calcular o total investido
    let totalInvestido = inicial + (aporte * meses);

    // Calcular o rendimento obtido
    let rendimento = saldo - totalInvestido;

    // Exibir os resultados
    document.getElementById("resultadoInvestimento").innerHTML =

        "<h3>Resultado da simulação</h3>" +

        "<p>Saldo final: R$ " + saldo.toFixed(2) + "</p>" +

        "<p>Total investido: R$ " + totalInvestido.toFixed(2) + "</p>" +

        "<p>Rendimento obtido: R$ " + rendimento.toFixed(2) + "</p>";
}
// Armazenar as despesas em centavos para evitar diferenças de arredondamento
let despesas = [];

function adicionarDespesa() {
    let campoDespesa = document.getElementById("valorDespesa");
    let valor = Number(campoDespesa.value);
    let valorCentavos = Math.round((valor + Number.EPSILON) * 100);
    let resultado = document.getElementById("resultadoDespesas");

    if (campoDespesa.value === "" || !Number.isFinite(valor) || valorCentavos <= 0) {
        resultado.textContent = "Informe uma despesa maior que zero.";
        return;
    }

    despesas.push(valorCentavos);
    campoDespesa.value = "";
    resultado.textContent = "";
    atualizarListaDespesas();
}

function atualizarListaDespesas() {
    let totalCentavos = despesas.reduce((total, valor) => total + valor, 0);

    document.getElementById("listaDespesas").innerHTML =
        "<h3>Despesas cadastradas</h3>" +
        despesas.map((valor, indice) =>
            "<p>Despesa " + (indice + 1) + ": R$ " +
            (valor / 100).toFixed(2) + "</p>"
        ).join("") +
        "<p><strong>Total: R$ " +
        (totalCentavos / 100).toFixed(2) + "</strong></p>";
}

function dividirDespesas() {
    let quantidade = Number(
        document.getElementById("quantidadePessoas").value
    );
    let campoQuantidade = document.getElementById("quantidadePessoas");
    let resultado = document.getElementById("resultadoDespesas");

    if (
        campoQuantidade.value === "" ||
        !Number.isInteger(quantidade) ||
        quantidade <= 0
    ) {
        resultado.textContent =
            "Informe uma quantidade válida de pessoas (número inteiro maior que zero).";
        return;
    }

    if (despesas.length === 0) {
        resultado.textContent =
            "Cadastre pelo menos uma despesa antes de realizar a divisão.";
        return;
    }

    let totalCentavos = despesas.reduce((total, valor) => total + valor, 0);
    let valorPorPessoaCentavos = Math.round(totalCentavos / quantidade);
    let valorUltimaPessoaCentavos =
        totalCentavos - valorPorPessoaCentavos * (quantidade - 1);

    resultado.innerHTML =
        "<h3>Resultado da divisão</h3>" +
        "<p>Total das despesas: R$ " +
        (totalCentavos / 100).toFixed(2) + "</p>" +
        "<p>Quantidade de pessoas: " +
        quantidade + "</p>" +
        (quantidade === 1
            ? "<p><strong>Valor por pessoa: R$ " +
              (totalCentavos / 100).toFixed(2) + "</strong></p>"
            : "<p>Valor para cada uma das primeiras " +
              (quantidade - 1) + " pessoas: R$ " +
              (valorPorPessoaCentavos / 100).toFixed(2) + "</p>" +
              "<p><strong>Valor para a última pessoa: R$ " +
              (valorUltimaPessoaCentavos / 100).toFixed(2) + "</strong></p>");
}


