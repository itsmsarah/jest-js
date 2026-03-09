import {Divide, IsEven, Sum} from './calculator'
import { Subtract } from './calculator'


//describe serve para nortear os testes q vc ta testando
describe("Estou testando apenas as funções do calculator.js",()=>{

    test("Sum:deve somar corretamente",()=>{
        expect(Sum(2,3)).toBe(5)
    })
    //da o nome pro teste e uma arrow function para mostrar 
    // oq ele vai fazer
    
    
    test("Subtract: deve subtrair corretamente", ()=>{
        expect(Subtract(10,2)).toBe(8)
    })
    
    test("Is even: deve retornar True para números pares", ()=>{
        expect(IsEven(6)).toBe(true)
    })
    
    test("Divide,deve identificar erro ao dividir", ()=>{
        expect(() => Divide(10,0)).toThrow("Não pode ser zero")
        //coloca parênteses vazio para inicializar já identificado se tem erro
        //o que ta escrito em aspas precisa estar igual a criação da função
    })
})



