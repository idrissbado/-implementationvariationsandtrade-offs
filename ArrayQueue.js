/**
 * Array-based Queue (Fixed size)
 */
class ArrayQueue {
    constructor(size) {
        this.size = size;
        this.queue = new Array(size);
        this.front = 0;
        this.rear = 0;
        this.count = 0;
    }

    enqueue(element) {
        if (this.count === this.size) throw new Error('Queue is full');
        this.queue[this.rear] = element;
        this.rear = (this.rear + 1) % this.size;
        this.count++;
    }

    dequeue() {
        if (this.isEmpty()) throw new Error('Queue is empty');
        const element = this.queue[this.front];
        this.queue[this.front] = undefined;
        this.front = (this.front + 1) % this.size;
        this.count--;
        return element;
    }

    isEmpty() {
        return this.count === 0;
    }

    peek() {
        if (this.isEmpty()) throw new Error('Queue is empty');
        return this.queue[this.front];
    }
}

module.exports = ArrayQueue;
