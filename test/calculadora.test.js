// importar função
const { somarDoisNumeros } = require('../src/calculadora');
const { expect } = require('chai');

describe('Teste da Função de Soma', function () {
    it('A função deve ser capaz de somar dois números positivos', function () {
        //Coletar o resultado da função
        const resultadoDaSoma = somarDoisNumeros(5, 3);

        //Comparar o resultado com o valor que você espera
        expect(resultadoDaSoma).to.equal(8);
    });

    it('A função deve ser capaz de somar um número positivo e um númeor negativo', function () {
        //Coletar o resultado da função
        const resultadoDaSoma = somarDoisNumeros(50, -15);

        //Comparar o resultado com o valor que você espera
        expect(resultadoDaSoma).to.equal(35);
    })
});