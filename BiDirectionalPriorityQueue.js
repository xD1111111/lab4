class BiDirectionalPriorityQueue {
  constructor() {
    this._data = [];
    this._insertionCounter = 0;
    this._maxPriorityIdx = -1;
    this._minPriorityIdx = -1;
  }

  get size() {
    return this._data.length;
  }

  get isEmpty() {
    return this._data.length === 0;
  }

  _updateIndicesAfterEnqueue(newIdx) {
    if (this._data.length === 1) {
      this._maxPriorityIdx = 0;
      this._minPriorityIdx = 0;
      return;
    }
    const p = this._data[newIdx].priority;
    if (p > this._data[this._maxPriorityIdx].priority) this._maxPriorityIdx = newIdx;
    if (p < this._data[this._minPriorityIdx].priority) this._minPriorityIdx = newIdx;
  }

  enqueue(item, priority) {
    const node = { item, priority, insertionIndex: this._insertionCounter++ };
    this._data.push(node);
    this._updateIndicesAfterEnqueue(this._data.length - 1);
    return this;
  }

  peek(mode) {
    if (this.isEmpty) return undefined;

    switch (mode) {
      case 'highest': return this._data[this._maxPriorityIdx].item;
      case 'lowest':  return this._data[this._minPriorityIdx].item;
      case 'oldest':  return this._data[0].item;
      case 'newest':  return this._data[this._data.length - 1].item;
      default:
        throw new Error(`peek: unknown mode "${mode}". Use: highest | lowest | oldest | newest`);
    }
  }
}

module.exports = BiDirectionalPriorityQueue;