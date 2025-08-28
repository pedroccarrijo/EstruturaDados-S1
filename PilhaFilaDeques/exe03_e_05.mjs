6// ex 03 e 05
import Deque from "./Deque.mjs";

let dequeTeste = new Deque();

dequeTeste.insertBack(1)
dequeTeste.insertFront(2)
dequeTeste.insertFront(3)
dequeTeste.insertBack(3)
dequeTeste.insertFront(5)

console.log(dequeTeste.print())

dequeTeste.insertBack(6)

dequeTeste.removeFront()
console.log(dequeTeste.print())

dequeTeste.insertBack(6)
console.log(dequeTeste.print())


