// Demo for Queue and Priority Queue variations
const ArrayQueue = require('./ArrayQueue');
const LinkedListQueue = require('./LinkedListQueue');
const MinHeapPriorityQueue = require('./MinHeapPriorityQueue');
const OrderedArrayPriorityQueue = require('./OrderedArrayPriorityQueue');

console.log('--- Array-based Queue ---');
const aq = new ArrayQueue(3);
aq.enqueue(1);
aq.enqueue(2);
aq.enqueue(3);
try { aq.enqueue(4); } catch (e) { console.log('Error:', e.message); }
console.log('peek:', aq.peek());
console.log('dequeue:', aq.dequeue());
console.log('dequeue:', aq.dequeue());
console.log('dequeue:', aq.dequeue());
try { aq.dequeue(); } catch (e) { console.log('Error:', e.message); }

console.log('\n--- Linked List-based Queue ---');
const llq = new LinkedListQueue();
llq.enqueue('a');
llq.enqueue('b');
llq.enqueue('c');
console.log('peek:', llq.peek());
console.log('dequeue:', llq.dequeue());
console.log('dequeue:', llq.dequeue());
console.log('dequeue:', llq.dequeue());
try { llq.dequeue(); } catch (e) { console.log('Error:', e.message); }

console.log('\n--- Min-Heap Priority Queue ---');
const mhpq = new MinHeapPriorityQueue();
mhpq.insert({ value: 'x', priority: 5 });
mhpq.insert({ value: 'y', priority: 2 });
mhpq.insert({ value: 'z', priority: 8 });
console.log('peekMin:', mhpq.peekMin());
console.log('extractMin:', mhpq.extractMin());
console.log('extractMin:', mhpq.extractMin());
console.log('extractMin:', mhpq.extractMin());
try { mhpq.extractMin(); } catch (e) { console.log('Error:', e.message); }

console.log('\n--- Ordered Array Priority Queue ---');
const oapq = new OrderedArrayPriorityQueue();
oapq.insert({ value: 'foo', priority: 3 });
oapq.insert({ value: 'bar', priority: 1 });
oapq.insert({ value: 'baz', priority: 2 });
console.log('peekMin:', oapq.peekMin());
console.log('extractMin:', oapq.extractMin());
console.log('extractMin:', oapq.extractMin());
console.log('extractMin:', oapq.extractMin());
try { oapq.extractMin(); } catch (e) { console.log('Error:', e.message); }
