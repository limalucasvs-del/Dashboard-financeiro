
/////////////////////////////////////////
// 1. SELEÇÃO DOS ELEMENTOS HTML
/////////////////////////////////////////

// 1.1. Dashboard
const saldoTotal = document.querySelector("#saldo-total");
const totalReceitas = document.querySelector("#total-receitas");
const totalDespesas = document.querySelector("#total-despesas");

// 1.2. Nova transação
const formulario = document.querySelector("#formulario-transacao");
const descricao = document.querySelector("#descricao");
const categoria = document.querySelector("#categoria");
const tipo = document.querySelector("#tipo");
const data = document.querySelector("#data");
const valor = document.querySelector("#valor");
const corpoTabela = document.querySelector(".tabela tbody");


/////////////////////////////////////////
// 2. VARIÁVEIS
/////////////////////////////////////////

const transacoes = [];


/////////////////////////////////////////
// 3. FUNÇÕES AUXILIARES
/////////////////////////////////////////

// 3.1. Formatação de moeda
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function formatarData (valor) {
        const numero = valor.split("-"); //cria a constante e separa em um array
        return numero[2] + '/' + numero[1] + '/' + numero[0];
        
}


/////////////////////////////////////////
// 4. EVENTO SUBMIT DO FORMULÁRIO
/////////////////////////////////////////

formulario.addEventListener("submit", function (event) {

    // Impede o comportamento padrão do formulário
    event.preventDefault();


    /////////////////////////////////////////
    // 4.1. CRIAÇÃO DO OBJETO TRANSAÇÃO
    /////////////////////////////////////////

    const transacao = {
        descricao: descricao.value,
        categoria: categoria.value,
        tipo: tipo.value,
        data: data.value,
        valor: Number(valor.value)
    };


    /////////////////////////////////////////
    // 4.2. CRIAÇÃO DA LINHA DA TABELA
    /////////////////////////////////////////

    const novaLinha = document.createElement("tr");


    /////////////////////////////////////////
    // 4.3. CRIAÇÃO DAS CÉLULAS
    /////////////////////////////////////////

    const celulaDescricao = document.createElement("td");
    const celulaCategoria = document.createElement("td");
    const celulaTipo = document.createElement("td");
    const celulaData = document.createElement("td");
    const celulaValor = document.createElement("td");
    const celulaAcao = document.createElement("td");

    /////////////////////////////////////////
    //4.4. BOTÃO EXCLUIR
    /////////////////////////////////////////

    //4.4.1 Criando o botão excluir

    const botao = document.createElement("button"); //Cria o botão
    botao.classList.add("botao-excluir"); //adiciona a classe ao botão
    botao.textContent = "Excluir"; //adiciona o texto ao botão excluir
    celulaAcao.appendChild(botao);

    //4.4.2 Caixa de confirmação com o click
    botao.addEventListener("click", () => {
        const confirmacao = confirm("Deseja excluir a linha?");

        if(confirmacao){
            //Fazer a exclusão
        }
    });

    /////////////////////////////////////////
    // 4.5. FORMATAÇÃO DO VALOR
    /////////////////////////////////////////

    let valorExibido = transacao.valor;

    if (transacao.tipo === "receita") {
        celulaValor.style.color = "green";

    } else if (transacao.tipo === "despesa") {
        celulaValor.style.color = "red";
        valorExibido = -transacao.valor;
    }

    const valorFormatado = formatarMoeda(valorExibido);

    const valorFormatadoData = formatarData(transacao.data);


    /////////////////////////////////////////
    // 4.6. PREENCHIMENTO DAS CÉLULAS
    /////////////////////////////////////////

    celulaDescricao.textContent = transacao.descricao;
    celulaCategoria.textContent = transacao.categoria;
    celulaTipo.textContent = transacao.tipo;
    celulaData.textContent = valorFormatadoData;
    celulaValor.textContent = valorFormatado;


    /////////////////////////////////////////
    // 4.7. ADICIONANDO CÉLULAS À LINHA
    /////////////////////////////////////////

    novaLinha.appendChild(celulaDescricao);
    novaLinha.appendChild(celulaCategoria);
    novaLinha.appendChild(celulaTipo);
    novaLinha.appendChild(celulaData);
    novaLinha.appendChild(celulaValor);
    novaLinha.appendChild(celulaAcao);


    /////////////////////////////////////////
    // 4.8. ADICIONANDO LINHA À TABELA
    /////////////////////////////////////////

    corpoTabela.appendChild(novaLinha);


    /////////////////////////////////////////
    // 4.9. ARMAZENAMENTO DA TRANSAÇÃO
    /////////////////////////////////////////

    transacoes.push(transacao);


    /////////////////////////////////////////
    // 4.10. LIMPEZA DO FORMULÁRIO
    /////////////////////////////////////////

    formulario.reset();


    /////////////////////////////////////////
    // 4.11. TESTES NO CONSOLE
    /////////////////////////////////////////

    console.log(transacao);
    console.log(transacoes);
    console.log(transacoes.length);

    atualizarDashboard();

});


/////////////////////////////////////////
// 5. DASHBOARD
/////////////////////////////////////////

function atualizarDashboard() {

    console.log(transacoes);

    let saldo = 0;
    let receitas = 0;
    let despesas = 0;


    /////////////////////////////////////////
    // 5.1. CÁLCULO DAS RECEITAS E DESPESAS
    /////////////////////////////////////////

    transacoes.forEach((transacao) => {

        if (transacao.tipo === "receita") {
            receitas += transacao.valor;

        } else if (transacao.tipo === "despesa") {
            despesas += transacao.valor;
        }

    });


    /////////////////////////////////////////
    // 5.2. CÁLCULO DO SALDO
    /////////////////////////////////////////

    saldo = receitas - despesas;


    /////////////////////////////////////////
    // 5.3. FORMATAÇÃO DOS VALORES
    /////////////////////////////////////////

    const saldoFinal = formatarMoeda(saldo);
    const receitasFinal = formatarMoeda(receitas);
    const despesasFinal = formatarMoeda(despesas);


    /////////////////////////////////////////
    // 5.4. ATUALIZAÇÃO DOS CARDS
    /////////////////////////////////////////

    saldoTotal.textContent = saldoFinal;
    totalReceitas.textContent = receitasFinal;
    totalDespesas.textContent = "- " + despesasFinal;

}




