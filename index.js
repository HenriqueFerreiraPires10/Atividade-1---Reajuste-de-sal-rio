import express from 'express';

const host  = '0.0.0.0';
const porta = 3000;
const server = express();
import express from 'express';

server.get('/', (req, res) => {
    res.send(`
        <h1>Reajuste Salarial</h1>
        <p>Informe os dados na URL:</p>
        <p>
        /ReajusteSalario?idade=30&sexo=M&salario_base=2000&anoContratacao=2015&matricula=123
        </p>
    `);
});

server.get('/ReajusteSalario', (req, res) => {

    let idade = parseInt(req.query.idade);
    let sexo = req.query.sexo;
    let salarioBase = parseFloat(req.query.salario_base);
    let anoContratacao = parseInt(req.query.anoContratacao);
    let matricula = parseInt(req.query.matricula);
    let anoAtual = new Date().getFullYear();

    if (idade <= 16 || isNaN(salarioBase) || anoContratacao <= 1960 || matricula <= 0) {
        res.send("<h1>Dados inválidos</h1>");
        return;
    }

    let anosEmpresa = anoAtual - anoContratacao;
    let percentual = 0;
    let valorExtra = 0;

    if (idade >= 18 && idade <= 39) {
        if (sexo == "M") {
            percentual = 0.10;
            valorExtra = (anosEmpresa <= 10) ? -10 : 17;
        } else {
            percentual = 0.08;
            valorExtra = (anosEmpresa <= 10) ? -11 : 16;
        }
    }

    if (idade >= 40 && idade <= 69) {
        if (sexo == "M") {
            percentual = 0.08;
            valorExtra = (anosEmpresa <= 10) ? -5 : 15;
        } else {
            percentual = 0.10;
            valorExtra = (anosEmpresa <= 10) ? -7 : 14;
        }
    }

    if (idade >= 70 && idade <= 99) {
        if (sexo == "M") {
            percentual = 0.15;
            valorExtra = (anosEmpresa <= 10) ? -15 : 13;
        } else {
            percentual = 0.17;
            valorExtra = (anosEmpresa <= 10) ? -17 : 12;
        }
    }

    let novoSalario = salarioBase + (salarioBase * percentual) + valorExtra;

    res.send(`
        <h1>Resultado</h1>
        <p>Matrícula: ${matricula}</p>
        <p>Idade: ${idade}</p>
        <p>Sexo: ${sexo}</p>
        <p>Salário base: R$ ${salarioBase.toFixed(2)}</p>
        <h2 style="color:green">Novo salário: R$ ${novoSalario.toFixed(2)}</h2>
        <a href="/">Voltar</a>
    `);
});

server.listen(porta, () => {
    console.log("Servidor rodando na porta 3000");
});