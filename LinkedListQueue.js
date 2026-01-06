/**
 * Linked List-based Queue (Dynamic size)
 */
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedListQueue {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    enqueue(element) {
        const newNode = new Node(element);
        if (!this.tail) {
            this.head = this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
    }

    dequeue() {
        if (this.isEmpty()) throw new Error('Queue is empty');
        const value = this.head.value;
        this.head = this.head.next;
        if (!this.head) this.tail = null;
        return value;
    }

    isEmpty() {
        return this.head === null;
    }

    peek() {
        if (this.isEmpty()) throw new Error('Queue is empty');
        return this.head.value;
    }
}

module.exports = LinkedListQueue;
