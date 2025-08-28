// ex 01
import Queue from './Queue.mjs'; 
let filaBanco = new Queue();
filaBanco.enqueue('Cliente 101');
filaBanco.enqueue('Cliente 102');
filaBanco.enqueue('Cliente 103');
filaBanco.enqueue('Cliente 104');
filaBanco.enqueue('Cliente 105');

console.log(filaBanco.print());

console.log(filaBanco.dequeue());

console.log(filaBanco.print());

filaBanco.enqueue('Cliente 106');
filaBanco.enqueue('Cliente 107');

console.log(filaBanco.print());

console.log(filaBanco.peek());

filaBanco.dequeue();
console.log(filaBanco.print());

console.log(filaBanco.getOperationCount())