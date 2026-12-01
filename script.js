const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

const obterCampo = (id) => document.getElementById(id);
const formatarMoeda = (valor) => formatadorMoeda.format(valor);
const formatarCentavos = (centavos) => formatarMoeda(centavos / 100);
const converterParaCentavos = (valor) => {
    const centavos = Math.round((valor + Number.EPSILON) * 100);
    return Number.isSafeInteger(centavos) ? centavos : null;
};

function mostrarResultado(id, mensagem, erro = false) {
    const resultado = obterCampo(id);
    resultado.textContent = mensagem;
    resultado.classList.toggle("erro", erro);
}

obterCampo("formDesconto").addEventListener("submit", (evento) => {
    evento.preventDefault();

    const campoPreco = obterCampo("preco");
    const campoDesconto = obterCampo("desconto");
    const preco = campoPreco.valueAsNumber;
    const desconto = campoDesconto.valueAsNumber;

    if (!campoPreco.validity.valid || !Number.isFinite(preco) || preco <= 0 ||
        !campoDesconto.validity.valid || !Number.isFinite(desconto) || desconto < 0 || desconto > 100) {
        mostrarResultado(
            "resultadoDesconto",
            "Informe um preço maior que zero e um desconto entre 0% e 100%.",
            true
        );
        return;
    }

    const economia = preco * (desconto / 100);
    if (!Number.isFinite(economia)) {
        mostrarResultado("resultadoDesconto", "O valor informado é muito alto para calcular.", true);
        return;
    }

    mostrarResultado(
        "resultadoDesconto",
        `Você economiza ${formatarMoeda(economia)}. Preço final: ${formatarMoeda(preco - economia)}.`
    );
});

obterCampo("formParcelas").addEventListener("submit", (evento) => {
    evento.preventDefault();

    const campoValorTotal = obterCampo("valorTotal");
    const campoQuantidade = obterCampo("quantidadeParcelas");
    const valorTotal = campoValorTotal.valueAsNumber;
    const quantidade = campoQuantidade.valueAsNumber;

    if (!campoValorTotal.validity.valid || !Number.isFinite(valorTotal) || valorTotal <= 0 ||
        !campoQuantidade.validity.valid || !Number.isSafeInteger(quantidade) || quantidade < 1) {
        mostrarResultado(
            "resultadoParcelas",
            "Informe um valor maior que zero e uma quantidade inteira de parcelas.",
            true
        );
        return;
    }

    const totalCentavos = Math.round((valorTotal + Number.EPSILON) * 100);
    if (!Number.isSafeInteger(totalCentavos)) {
        mostrarResultado("resultadoParcelas", "O valor informado é muito alto para calcular.", true);
        return;
    }

    const parcelaCentavos = Math.floor(totalCentavos / quantidade);
    const ultimaParcelaCentavos = totalCentavos - parcelaCentavos * (quantidade - 1);
    const mensagem = quantidade === 1
        ? `1 parcela de ${formatarCentavos(totalCentavos)}.`
        : `${quantidade - 1} parcelas de ${formatarCentavos(parcelaCentavos)} e a última de ${formatarCentavos(ultimaParcelaCentavos)}.`;

    mostrarResultado("resultadoParcelas", mensagem);
});

obterCampo("formInvestimento").addEventListener("submit", (evento) => {
    evento.preventDefault();

    const campoInicial = obterCampo("investimentoInicial");
    const campoAporte = obterCampo("aporteMensal");
    const campoTaxa = obterCampo("taxaMensal");
    const campoMeses = obterCampo("periodo");
    const inicial = campoInicial.valueAsNumber;
    const aporte = campoAporte.valueAsNumber;
    const taxa = campoTaxa.valueAsNumber;
    const meses = campoMeses.valueAsNumber;

    if (!campoInicial.validity.valid || !Number.isFinite(inicial) || inicial < 0 ||
        !campoAporte.validity.valid || !Number.isFinite(aporte) || aporte < 0 ||
        !campoTaxa.validity.valid || !Number.isFinite(taxa) || taxa < 0 ||
        !campoMeses.validity.valid || !Number.isSafeInteger(meses) || meses < 1 || meses > 1200) {
        mostrarResultado(
            "resultadoInvestimento",
            "Preencha os valores corretamente. Valores e taxa não podem ser negativos; o período deve ser de 1 a 1200 meses.",
            true
        );
        return;
    }

    let saldo = inicial;
    const taxaDecimal = taxa / 100;

    for (let mes = 0; mes < meses; mes += 1) {
        saldo = saldo * (1 + taxaDecimal) + aporte;
        if (!Number.isFinite(saldo)) {
            mostrarResultado(
                "resultadoInvestimento",
                "O resultado é muito alto para ser calculado. Reduza a taxa ou os valores informados.",
                true
            );
            return;
        }
    }

    const totalInvestido = inicial + aporte * meses;
    mostrarResultado(
        "resultadoInvestimento",
        `Saldo final estimado: ${formatarMoeda(saldo)}. Total investido: ${formatarMoeda(totalInvestido)}. Rendimento: ${formatarMoeda(saldo - totalInvestido)}.`
    );
});

const despesas = [];
let proximoIdDespesa = 1;

function atualizarDivisao() {
    const totalCentavos = despesas.reduce((total, despesa) => total + despesa.valorCentavos, 0);
    obterCampo("totalDespesas").textContent = formatarCentavos(totalCentavos);

    const campoQuantidade = obterCampo("quantidadePessoas");
    const quantidade = campoQuantidade.valueAsNumber;
    const listaParticipantes = obterCampo("valoresParticipantes");
    listaParticipantes.replaceChildren();

    if (!campoQuantidade.validity.valid ||
        !Number.isSafeInteger(quantidade) || quantidade < 1 || quantidade > 1000) {
        mostrarResultado(
            "mensagemDespesas",
            "Informe de 1 a 1000 participantes para calcular a divisão.",
            true
        );
        return;
    }

    if (despesas.length === 0) {
        mostrarResultado("mensagemDespesas", "Adicione uma despesa para calcular a divisão.");
        return;
    }

    mostrarResultado("mensagemDespesas", "");
    const valorBase = Math.floor(totalCentavos / quantidade);
    const centavosRestantes = totalCentavos % quantidade;

    for (let indice = 0; indice < quantidade; indice += 1) {
        const item = document.createElement("li");
        const valorParticipante = valorBase + (indice < centavosRestantes ? 1 : 0);
        item.textContent = `Participante ${indice + 1}: ${formatarCentavos(valorParticipante)}`;
        listaParticipantes.append(item);
    }
}

function renderizarDespesas() {
    const lista = obterCampo("listaDespesas");
    lista.replaceChildren();

    despesas.forEach((despesa) => {
        const item = document.createElement("li");
        const descricao = document.createElement("span");
        const botaoRemover = document.createElement("button");

        descricao.textContent = `${despesa.descricao} — ${formatarCentavos(despesa.valorCentavos)}`;
        botaoRemover.type = "button";
        botaoRemover.className = "botao-remover";
        botaoRemover.dataset.despesaId = String(despesa.id);
        botaoRemover.setAttribute("aria-label", `Remover ${despesa.descricao}`);
        botaoRemover.textContent = "Remover";

        item.append(descricao, botaoRemover);
        lista.append(item);
    });

    atualizarDivisao();
}

obterCampo("formDespesa").addEventListener("submit", (evento) => {
    evento.preventDefault();

    const campoDescricao = obterCampo("descricaoDespesa");
    const campoValor = obterCampo("valorDespesa");
    const descricao = campoDescricao.value.trim();
    const valor = campoValor.valueAsNumber;

    if (!campoDescricao.validity.valid || !descricao ||
        !campoValor.validity.valid || !Number.isFinite(valor) || valor <= 0) {
        mostrarResultado(
            "mensagemDespesas",
            "Informe uma descrição e um valor de despesa maior que zero.",
            true
        );
        return;
    }

    const valorCentavos = converterParaCentavos(valor);
    const totalAtual = despesas.reduce((total, despesa) => total + despesa.valorCentavos, 0);
    if (valorCentavos === null || valorCentavos <= 0 ||
        !Number.isSafeInteger(totalAtual + valorCentavos)) {
        mostrarResultado(
            "mensagemDespesas",
            "O valor desta despesa ultrapassa o limite que pode ser calculado.",
            true
        );
        return;
    }

    despesas.push({
        id: proximoIdDespesa,
        descricao,
        valorCentavos
    });
    proximoIdDespesa += 1;
    obterCampo("descricaoDespesa").value = "";
    obterCampo("valorDespesa").value = "";
    renderizarDespesas();
    obterCampo("descricaoDespesa").focus();
});

obterCampo("listaDespesas").addEventListener("click", (evento) => {
    const botao = evento.target.closest("button[data-despesa-id]");
    if (!botao) {
        return;
    }

    const id = Number(botao.dataset.despesaId);
    const indice = despesas.findIndex((despesa) => despesa.id === id);
    if (indice !== -1) {
        despesas.splice(indice, 1);
        renderizarDespesas();
    }
});

obterCampo("quantidadePessoas").addEventListener("input", atualizarDivisao);
atualizarDivisao();
