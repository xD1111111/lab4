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

  _refreshIndices() {
    if (this._data.length === 0) {
      this._maxPriorityIdx = -1;
      this._minPriorityIdx = -1;
      return;
    }
    let maxIdx = 0;
    let minIdx = 0;
    for (let i = 1; i < this._data.length; i++) {
      if (this._data[i].priority > this._data[maxIdx].priority) maxIdx = i;
      if (this._data[i].priority < this._data[minIdx].priority) minIdx = i;
    }
    this._maxPriorityIdx = maxIdx;
    this._minPriorityIdx = minIdx;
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

  dequeue(mode) {
    if (this.isEmpty) return undefined;

    let removed;

    switch (mode) {
      case 'oldest': {
        removed = this._data.shift();
        if (this._data.length === 0) {
          this._maxPriorityIdx = -1;
          this._minPriorityIdx = -1;
        } else {
          this._maxPriorityIdx = Math.max(0, this._maxPriorityIdx - 1);
          this._minPriorityIdx = Math.max(0, this._minPriorityIdx - 1);
          const needsRescan =
            this._data[this._maxPriorityIdx].priority < removed.priority ||
            this._data[this._minPriorityIdx].priority > removed.priority;
          if (needsRescan) this._refreshIndices();
        }
        break;
      }

      case 'newest': {
        removed = this._data.pop();
        if (this._data.length === 0) {
          this._maxPriorityIdx = -1;
          this._minPriorityIdx = -1;
        } else {
          const poppedWasExtreme =
            this._maxPriorityIdx >= this._data.length ||
            this._minPriorityIdx >= this._data.length;
          if (poppedWasExtreme) this._refreshIndices();
        }
        break;
      }

      case 'highest': {
        const idx = this._maxPriorityIdx;
        removed = this._data[idx];
        this._data.splice(idx, 1);
        this._refreshIndices();
        break;
      }

      case 'lowest': {
        const idx = this._minPriorityIdx;
        removed = this._data[idx];
        this._data.splice(idx, 1);
        this._refreshIndices();
        break;
      }

      default:
        throw new Error(`dequeue: unknown mode "${mode}". Use: highest | lowest | oldest | newest`);
    }

    return removed.item;
  }
}

module.exports = BiDirectionalPriorityQueue;