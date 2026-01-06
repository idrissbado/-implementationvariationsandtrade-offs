/**
 * Ordered Array-based Priority Queue
 */
class OrderedArrayPriorityQueue {
    constructor() {
        this.array = [];
    }

    insert(element) {
        // Insert and keep array sorted by priority
        let idx = 0;
        while (idx < this.array.length && this.array[idx].priority <= element.priority) {
            idx++;
        }
        this.array.splice(idx, 0, element);
    }

    extractMin() {
        if (this.isEmpty()) throw new Error('Priority queue is empty');
        return this.array.shift();
    }

    peekMin() {
        if (this.isEmpty()) throw new Error('Priority queue is empty');
        return this.array[0];
    }

    isEmpty() {
        return this.array.length === 0;
    }
}

module.exports = OrderedArrayPriorityQueue;
