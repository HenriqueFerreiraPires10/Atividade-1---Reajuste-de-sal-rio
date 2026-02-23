import express from 'express';

const host  = '0.0.0.0';
const porta = 3000;
const server = express();

server.get('/', (requisicao, resposta) => {
    resposta.send(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Reajuste Salarial</title>
        </head>
        <body>
            <h1>Calculadora de Reajuste Salarial</h1>
            <p>Informe os dados na URL para calcular o reajuste:</p>
            <p><b>Exemplo:</b> http://localhost:3000/ReajusteSalario?idade=30&sexo=M&salario_base=2000&anoContratacao=2015&matricula=12345</p>

            <h2>Parâmetros necessários:</h2>
            <ul>
                <li><b>idade</b> - deve ser maior que 16</li>
                <li><b>sexo</b> - M ou F</li>
                <li><b>salario_base</b> - número com casas decimais (ex: 1500.00)</li>
                <li><b>anoContratacao</b> - ano inteiro maior que 1960</li>
                <li><b>matricula</b> - número inteiro maior que zero</li>
            </ul>
        </body>
        </html>
    `);
});

server.get('/ReajusteSalario', (requisicao, resposta) => {
    const idade = parseInt(requisicao.query.idade);
    const sexo  = requisicao.query.sexo;
    const salarioBase = parseFloat(requisicao.query.salario_base);
    const anoContratacao = parseInt(requisicao.query.anoContratacao);
    const matricula      = parseInt(requisicao.query.matricula);
    const anoAtual       = new Date().getFullYear();

    // Validações
    if (isNaN(idade) || idade <= 16) {
        return resposta.send('<h1>Erro: idade inválida. Deve ser maior que 16.</h1>');
    }
    if (sexo !== 'M' && sexo !== 'F') {
        return resposta.send('<h1>Erro: sexo inválido. Use M ou F.</h1>');
    }
    if (isNaN(salarioBase) || salarioBase <= 0) {
        return resposta.send('<h1>Erro: salário base inválido.</h1>');
    }
    if (isNaN(anoContratacao) || anoContratacao <= 1960 || anoContratacao > anoAtual) {
        return resposta.send(`<h1>Erro: ano de contratação inválido. Deve ser entre 1961 e ${anoAtual}.</h1>`);
    }
    if (isNaN(matricula) || matricula <= 0) {
        return resposta.send('<h1>Erro: matrícula inválida. Deve ser maior que zero.</h1>');
    }

    // Cálculo do reajuste
    const anosNaEmpresa = anoAtual - anoContratacao;
    let percentual = 0;
    let ajusteFixo = 0;

    if (idade >= 18 && idade <= 39) {
        if (sexo === 'M') { percentual = 0.10; ajusteFixo = anosNaEmpresa <= 10 ? -10 : 17; }
        else              { percentual = 0.08; ajusteFixo = anosNaEmpresa <= 10 ? -11 : 16; }
    } else if (idade >= 40 && idade <= 69) {
        if (sexo === 'M') { percentual = 0.08; ajusteFixo = anosNaEmpresa <= 10 ? -5  : 15; }
        else              { percentual = 0.10; ajusteFixo = anosNaEmpresa <= 10 ? -7  : 14; }
    } else if (idade >= 70 && idade <= 99) {
        if (sexo === 'M') { percentual = 0.15; ajusteFixo = anosNaEmpresa <= 10 ? -15 : 13; }
        else              { percentual = 0.17; ajusteFixo = anosNaEmpresa <= 10 ? -17 : 12; }
    } else {
        return resposta.send('<h1>Erro: idade fora da faixa da tabela (18 a 99 anos).</h1>');
    }

    const novoSalario = salarioBase + (salarioBase * percentual) + ajusteFixo;

    resposta.send(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Resultado</title>
        </head>
        <body>
            <h1>Resultado do Reajuste</h1>
            <p><b>Matrícula:</b> ${matricula}</p>
            <p><b>Idade:</b> ${idade} anos</p>
            <p><b>Sexo:</b> ${sexo}</p>
            <p><b>Ano de contratação:</b> ${anoContratacao} (${anosNaEmpresa} anos na empresa)</p>
            <p><b>Salário base:</b> R$ ${salarioBase.toFixed(2)}</p>
            <p><b>Reajuste aplicado:</b> ${percentual * 100}%</p>
            <p><b>Ajuste fixo:</b> R$ ${ajusteFixo.toFixed(2)}</p>
            <hr>
            <h2>Novo salário: R$ ${novoSalario.toFixed(2)}</h2>
            <a href="/">Voltar</a>
        </body>
        </html>
    `);
});

server.listen(porta, host, () => {
    console.log(`Servidor escutando em http://${host}:${porta}`);
});