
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
// 2. VARIÁVEIS INÍCIO
/////////////////////////////////////////

const transacoes = [];
const dadosSalvos = localStorage.getItem("transacoes");
let idEmEdicao = null;

if (dadosSalvos !== null) {
    const dadosConvertidos = JSON.parse(dadosSalvos);
    transacoes.push(...dadosConvertidos);
}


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

// 3.2. Formatação de data
function formatarData(valor) {
    const numero = valor.split("-");
    return numero[2] + '/' + numero[1] + '/' + numero[0];
}

//3.3 Salvando dados
function salvarTransacoes() {
    localStorage.setItem("transacoes", JSON.stringify(transacoes));
}


/////////////////////////////////////////
// 4. ATUALIZAÇÃO DA TABELA
/////////////////////////////////////////

atualizarTabela();
atualizarDashboard();

function atualizarTabela() {

    // Limpa a tabela antes de reconstruí-la
    corpoTabela.innerHTML = "";

    // Percorre o array transações
    transacoes.forEach((transacao) => {

        /////////////////////////////////////////
        // 4.1. CRIAÇÃO DA LINHA
        /////////////////////////////////////////

        const novaLinha = document.createElement("tr");


        /////////////////////////////////////////
        // 4.2. CRIAÇÃO DAS CÉLULAS
        /////////////////////////////////////////

        const celulaDescricao = document.createElement("td");
        const celulaCategoria = document.createElement("td");
        const celulaTipo = document.createElement("td");
        const celulaData = document.createElement("td");
        const celulaValor = document.createElement("td");
        const celulaAcao = document.createElement("td");


        /////////////////////////////////////////
        // 4.3. BOTÕES
        /////////////////////////////////////////

        //4.3.1 Botão Excluir
        const botao = document.createElement("button");
        botao.type = "button";

        botao.classList.add("botao-excluir");
        botao.dataset.id = transacao.id; //associa o id ao botão
        botao.textContent = "Excluir";

        celulaAcao.appendChild(botao);

        // 4.3.2. Botão modificar
        const botaoModificar = document.createElement("button");
        botaoModificar.type = "button";
        botaoModificar.classList.add("botao-modificar");
        botaoModificar.dataset.id = transacao.id;
        botaoModificar.textContent = "Modificar"; 

        celulaAcao.appendChild(botaoModificar);


        // Evento declique do botão excluir
        botao.addEventListener("click", () => {

            const confirmacao = confirm("Deseja excluir a linha?");
            const indice = transacoes.findIndex((transacao)=> {
                return transacao.id === botao.dataset.id;
            })

            if (confirmacao && indice !== -1) {

                // Remove o objeto do array
                transacoes.splice(indice, 1);

                // Atualiza a tabela, o dashboard e o armazenamento
                atualizarTabela();
                atualizarDashboard();
                salvarTransacoes();

            }

        });

        // Evento de clique do botão modificar
        botaoModificar.addEventListener("click", () => {
            const indice = transacoes.findIndex((transacao)=> {
                return transacao.id === botaoModificar.dataset.id;
            })
            const transacao = transacoes[indice];
            descricao.value = transacao.descricao;
            categoria.value = transacao.categoria;
            tipo.value = transacao.tipo;
            data.value = transacao.data;
            valor.value = transacao.valor;
            idEmEdicao = transacao.id;
        });

        /////////////////////////////////////////
        // 4.4. FORMATAÇÃO DO VALOR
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
        // 4.5. PREENCHIMENTO DAS CÉLULAS
        /////////////////////////////////////////

        celulaDescricao.textContent = transacao.descricao;
        celulaCategoria.textContent = transacao.categoria;
        celulaTipo.textContent = transacao.tipo;
        celulaData.textContent = valorFormatadoData;
        celulaValor.textContent = valorFormatado;


        /////////////////////////////////////////
        // 4.6. ADICIONANDO CÉLULAS À LINHA
        /////////////////////////////////////////

        novaLinha.appendChild(celulaDescricao);
        novaLinha.appendChild(celulaCategoria);
        novaLinha.appendChild(celulaTipo);
        novaLinha.appendChild(celulaData);
        novaLinha.appendChild(celulaValor);
        novaLinha.appendChild(celulaAcao);


        /////////////////////////////////////////
        // 4.7. ADICIONANDO LINHA À TABELA
        /////////////////////////////////////////

        corpoTabela.appendChild(novaLinha);

    });

}


/////////////////////////////////////////
// 5. EVENTO SUBMIT DO FORMULÁRIO
/////////////////////////////////////////

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    /////////////////////////////////////////
    // 5.1. CASO SEJA UM VALOR NOVO
    /////////////////////////////////////////

    if (idEmEdicao === null ) {

        // 5.1.1 Criando o objeto 

        const transacao = {
            id: crypto.randomUUID(),
            descricao: descricao.value,
            categoria: categoria.value,
            tipo: tipo.value,
            data: data.value,
            valor: Number(valor.value)
        };

        //5.1.2. Armazenando a transação

        transacoes.push(transacao);
        salvarTransacoes();
    
    }
    
    /////////////////////////////////////////
    // 5.2. CASO SEJA UM VALOR MODIFICADO
    /////////////////////////////////////////
    
    else {
        
        // 5.2.1. Criando o objeto 

        const transacao = {
            id: idEmEdicao,
            descricao: descricao.value,
            categoria: categoria.value,
            tipo: tipo.value,
            data: data.value,
            valor: Number(valor.value)
        };
        
        const indice = transacoes.findIndex((transacao)=> {
            return transacao.id === idEmEdicao;
        })

        //5.2.2. Salvando o objeto
        if (indice !==null) {

        transacoes[indice]= transacao;
        idEmEdicao = null;
        };
        
        salvarTransacoes();
    
    }

    /////////////////////////////////////////
    // 5.3. ATUALIZAÇÃO DA INTERFACE
    /////////////////////////////////////////

    atualizarTabela();
    atualizarDashboard();


    /////////////////////////////////////////
    // 5.4. LIMPEZA DO FORMULÁRIO
    /////////////////////////////////////////

    formulario.reset();


    /////////////////////////////////////////
    // 5.5. TESTES NO CONSOLE
    /////////////////////////////////////////

    console.log(transacoes);
    console.log(transacoes.length);

});


/////////////////////////////////////////
// 6. DASHBOARD
/////////////////////////////////////////

function atualizarDashboard() {

    console.log(transacoes);

    let saldo = 0;
    let receitas = 0;
    let despesas = 0;


    /////////////////////////////////////////
    // 6.1. CÁLCULO DAS RECEITAS E DESPESAS
    /////////////////////////////////////////

    transacoes.forEach((transacao) => {

        if (transacao.tipo === "receita") {

            receitas += transacao.valor;

        } else if (transacao.tipo === "despesa") {

            despesas += transacao.valor;

        }

    });


    /////////////////////////////////////////
    // 6.2. CÁLCULO DO SALDO
    /////////////////////////////////////////

    saldo = receitas - despesas;


    /////////////////////////////////////////
    // 6.3. FORMATAÇÃO DOS VALORES
    /////////////////////////////////////////

    const saldoFinal = formatarMoeda(saldo);
    const receitasFinal = formatarMoeda(receitas);
    const despesasFinal = formatarMoeda(despesas);


    /////////////////////////////////////////
    // 6.4. ATUALIZAÇÃO DOS CARDS
    /////////////////////////////////////////

    saldoTotal.textContent = saldoFinal;
    totalReceitas.textContent = receitasFinal;
    totalDespesas.textContent = "- " + despesasFinal;

}
