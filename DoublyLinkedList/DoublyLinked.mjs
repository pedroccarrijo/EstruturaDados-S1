class Node {
  constructor(val) {
    this.prev = null;
    this.data = val; // Informação relevante para o usuário
    this.next = null; // Ponteiro para o próximo nodo da sequência
  }
}

export default class DoublyLinkedList {
  #head; // Início da lista (cabeça)
  #tail; // Fim da lista (cauda)
  #count; // Quantidade de elementos da lista
  #removedHistory;

  constructor() {
    this.#head = null;
    this.#tail = null;
    this.#count = 0;
    this.#removedHistory = [];
  }

  // Getter que retorna se a lista encadeada está vazia ou não
  get isEmpty() {
    return this.#count === 0;
  }

  // Getter que retorna a quantidade de elementos da lista
  get count() {
    return this.#count;
  }

  // Método PRIVADO que encontra um nodo por sua posição
  #findNode(pos) {
    let node;
    // Nodo encontra-se na primeira metade da lista
    if (pos < this.#count / 2) {
      node = this.#head;
      for (let i = 0; i < pos; i++) node = node.next;
    }
    // Nodo encontra-se na segunda metade da lista
    else {
      node = this.#tail;
      for (let i = this.#count - 1; i > pos; i--) node = node.prev;
    }
    return node;
  }

  // Método para inserir em qualquer posição
  insert(pos, val) {
    // Cria o nodo a ser inserido, contendo a informação
    // passada pelo usuário
    let inserted = new Node(val);

    // 1º caso: lista vazia
    if (this.isEmpty) {
      // O nodo inserido será, ao mesmo tempo, o início
      // e o fim da lista
      this.#head = inserted;
      this.#tail = inserted;
    }

    // 2º caso: inserção na primeira posição
    else if (pos === 0) {
      // O nodo inserido aponta à frente para o #head
      inserted.next = this.#head;
      // #head aponta para trás para o nodo inserido
      this.#head.prev = inserted;
      // #head passa a ser o inserted
      this.#head = inserted;
    }

    // 3º caso: inserção na última posição
    else if (pos >= this.#count) {
      // O nodo inserido aponta para trás para o #tail
      inserted.prev = this.#tail;
      // #tail aponta para a frente para o nodo inserido
      this.#tail.next = inserted;
      // # tail passa a apontar para o nodo inserido
      this.#tail = inserted;
    }

    // 4º caso: inserção em posição intermediária
    else {
      // Nodo que atualmente ocupa a posição de inserção
      let nodePos = this.#findNode(pos);
      // Nodo imediatamente anterior a nodePos
      let before = nodePos.prev;
      // O nodo anterior passa a apontar, para frente, para o nodo inserido
      before.next = inserted;
      // O nodo inserido passa a apontar, para trás, para o nodo anterior
      inserted.prev = before;
      // O nodo inserido passa a apontar, para a frente, para o nodo da posição
      inserted.next = nodePos;
      // O nodo da posição passa a apontar, para trás, para o nodo inserido
      nodePos.prev = inserted;
    }

    this.#count++;
  }

  // Método de atalho para inserção na primeira posição
  insertHead(val) {
    this.insert(0, val);
  }

  // Método de atalho para inserção na última posição
  insertTail(val) {
    this.insert(this.#count, val);
  }

  //método para remover um nodo de qualquer posição
  remove(pos) {
    //1º caso: lista vazia ou posição fora dos limites
    if (this.isEmpty || pos < 0 || pos > this.#count - 1) return undefined;

    let removed;

    //2º caso: remoção do primeiro
    if (pos === 0) {
      removed = this.#head;
      this.#removedHistory.push(removed.data)

      //o segundo nodo(next de removed) passa a ser o novo #head
      this.#head = removed.next;
      //se o novo #head for um nodo válido, ele não pode ter prev
      if (this.#head) this.#head.prev = null;
      //Caso especial: remoção do nodo único de uma lista
      if (this.#count === 1) this.#tail = null;
      //3º caso: remoção do #tail
    } else if (pos === this.#count - 1) {
      removed = this.#tail;
      this.#removedHistory.push(removed.data)

      //o penúltimo nodo(prev de removed) passa a ser o #tail
      this.#tail = removed.prev;
      //se o novo #tail for um nodo válido, ele não pode ter um sucessor
      if (this.#tail) this.#tail.next = null;
      //4º caso: remoção em posição intermediária
    } else {
      removed = this.#findNode(pos); //Nodo a ser removido
      this.#removedHistory.push(removed.data)

      let before = removed.prev; // Nodo anterior ao removido
      let after = removed.next; // Nodo posterior ao removido

      //o before.next passa a apontar after
      before.next = after;

      //o after.prev passa a apontar para before
      after.prev = before;
    }

    this.#count--;

    return removed.data;
  }

  //método de atalho para remoção da primeira posição
  removeHead() {
    return this.remove(0);
  }

  //método de atalho para remoção da última posição (#tail)
  removeTail() {
    return this.remove(this.#count - 1);
  }

  //método de atalho para consultar o conteudo de qualuqer nodo, passando a posição
  peek(pos) {
    //lista vazia ou posição fora dos limites
    if (this.isEmpty || pos < 0 || pos > this.#count - 1) return undefined;
    const node = this.#findNode(pos);
    return node.data;
  }

  //método para exibição da lista duplamente encadeada
  print() {
    let output = "( ";
    let node = this.#head;

    for (let i = 0; i < this.#count; i++) {
      if (output !== "( ") {
        output += ", ";
      }
      output += `[${i}]: ${node.data}`
      node = node.next
    }
    output += ` ), count: ${this.#count}`
    return output
    
  }

  history() {
    let output = "( ";

    if(this.#removedHistory.length === 0){
        return output = "Nenhuma remoção"
    }
    
    else{
        for (let i = 0; i < this.#removedHistory.length; i++) { 
        if (output !== "( ") {
            output += ", ";
        }
        output += `[${i}]: ${this.#removedHistory[i]}`
        }
        output += ` ), count: ${this.#removedHistory.length}`
        return output
        }
    }

        reverse() {
        if (this.isEmpty || this.#count === 0) return undefined;

        let pos = this.#head;
        let troca = null;

        for (let i = 0; i < this.#count; i++) { 
            troca = pos.prev; 
            pos.prev = pos.next; 
            pos.next = troca;
            pos = pos.prev;
        }
        troca = this.#head;
        this.#head = this.#tail;
        this.#tail = troca;
        }

        countOccurrences(valor){

            let node = this.#head;
            let contagem = 0

            for(let i = 0; i < this.#count; i++){
                if (node.data === valor ){
                    contagem++
                }
                node = node.next;
            }
            return contagem;
        }

        removeAll(valor){
            let node = this.#head;
            let aux = 0;

            while (node !== null) {
                if (node.data === valor) {
                this.remove(aux); 
                node = node.next;   
            
            } 
            else {
            node = node.next;
            aux++; 
            }
    }
        }
        
        toArray(){ 
            let vet = [];
            let node = this.#head;
    
            for(let i = 0; i < this.#count; i++){
                vet.push(node.data);
                node = node.next
            }
            return vet;
        }
        

}


const lista = new DoublyLinkedList();

//01
lista.insertTail("item 1"),
lista.insertTail("item 2");
lista.insertTail("item 3");
console.log(lista.print());
console.log(lista.history());
lista.removeHead();
lista.removeHead();
console.log(lista.print());
console.log(lista.history());

//02
lista.insertTail("item 1");
lista.insertTail("item 2");
lista.insertTail("item 3");
console.log(lista.print());
lista.reverse();
console.log(lista.print());

//03
lista.insertTail("item 1");
lista.insertTail("item 2");
lista.insertTail("item 2");
lista.insertTail("item 3");
console.log(lista.print());
console.log(lista.countOccurrences("item 2"))

//04
lista.insertTail("item 1");
lista.insertTail("item 2");
lista.insertTail("item 2");
lista.insertTail("item 2");
lista.insertTail("item 3");
console.log(lista.print());
lista.removeAll("item 2");
console.log(lista.print());

//05
lista.insertTail("item 1")
lista.insertTail("item 2")
lista.insertTail("item 3")
console.log(lista.print())
console.log(lista.toArray())
