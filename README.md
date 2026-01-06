# Queue & Priority Queue Implementation Variations and Trade-offs

[![Node](https://img.shields.io/badge/Node-18%2B-43853d?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Language](https://img.shields.io/badge/Language-JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## What You're Aiming For
Practice implementing and understanding trade-offs of different Queue and Priority Queue variations.

---

## Implemented Structures
### Queue
- **Array-based Queue (Fixed size):**
  - Circular buffer, O(1) operations, limited by size.
- **Linked List-based Queue (Dynamic size):**
  - Singly linked list, O(1) operations, dynamic size.

### Priority Queue
- **Min-Heap-based Priority Queue:**
  - Binary heap, O(log n) insert/extractMin.
- **Ordered Array-based Priority Queue:**
  - Sorted array, O(n) insert, O(1) extractMin.

## Edge Cases Handled
- Dequeue/extractMin from empty structure throws error.
- Inserting into full array-based queue throws error.
- Peeking from empty structure throws error.

## Usage
```bash
node demo.js
```

## Demo Output
```
--- Array-based Queue ---
peek: 1
dequeue: 1
dequeue: 2
dequeue: 3
Error: Queue is empty

--- Linked List-based Queue ---
peek: a
dequeue: a
dequeue: b
dequeue: c
Error: Queue is empty

--- Min-Heap Priority Queue ---
peekMin: { value: 'y', priority: 2 }
extractMin: { value: 'y', priority: 2 }
extractMin: { value: 'x', priority: 5 }
extractMin: { value: 'z', priority: 8 }
Error: Priority queue is empty

--- Ordered Array Priority Queue ---
peekMin: { value: 'bar', priority: 1 }
extractMin: { value: 'bar', priority: 1 }
extractMin: { value: 'baz', priority: 2 }
extractMin: { value: 'foo', priority: 3 }
Error: Priority queue is empty
```

## Files
- `ArrayQueue.js`: Array-based queue
- `LinkedListQueue.js`: Linked list-based queue
- `MinHeapPriorityQueue.js`: Min-heap-based priority queue
- `OrderedArrayPriorityQueue.js`: Ordered array-based priority queue
- `demo.js`: Demo and test harness

---

*See code for details and run demo.js to explore.*