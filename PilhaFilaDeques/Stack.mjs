/*
    ESTRUTURA DE DADOS PILHA

    - Pilha é uma lista linear de acesso restrito, que permite apenas as operações
      de inserção (push) e retirada (pop), ambas ocorrendo no final da estrutura.
    - Como consequência, a pilha funciona pelo princípio LIFO (Last In, First Out -
      último a entrar, primeiro a sair).
    - A principal aplicação das pilhas são tarefas que envolvem a inversão de uma
      sequência de dados.
*/
export default class Stack {

    #historyData 
    history(){
        return this.#historyData
    }

    #data       // Vetor privado
    #max

    constructor() {
        this.#data = []    // Vetor vazio
        this.#historyData =[]
        this.max = 5
    }

    // Método para inserção no vetor
    push(val) {
        if (this.#data.length >= this.max){
            console.log("erro! limite máximo")
        } else {
            this.#data.push(val)
        }
    }

    // Método para remoção do vetor
    pop() {
        return this.#historyData.push(this.#data.pop())
    }

    // Método para consultar o topo (última posição) da pilha
    // sem remover o elemento
    peek() {
        return this.#data[this.#data.length - 1]
    }

    // Getter para informar se a pilha está ou não vazia
    // (propriedade somente leitura)
    get isEmpty() {
        return this.#data.length === 0
    }

    // Método que imprime a pilha (para efeitos de depuração)
    print() {
        return JSON.stringify(this.#data) //O método JSON.stringify() converte valores em javascript para uma String JSON.
    }
}

////////////////////////////////////////////////////////////////