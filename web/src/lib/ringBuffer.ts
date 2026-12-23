export class RingBuffer<T> {
  private readonly buffer: (T | undefined)[];
  private readIdx = 0;
  private writeIdx = 0;
  private count = 0;
  private capacity = 0;

  constructor(capacity: number) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new RangeError('Capacity must be a positive integer');
    }
    this.buffer = new Array<T | undefined>(capacity);
    this.capacity = capacity;
  }

  get size(): number {
    return this.count;
  }

  get isEmpty(): boolean {
    return this.count === 0;
  }

  get isFull(): boolean {
    return this.count === this.capacity;
  }

  push(item: T): void {
    this.buffer[this.writeIdx] = item;
    this.writeIdx = (this.writeIdx + 1) % this.capacity;

    if (this.count === this.capacity) {
      // Advance read pointer so the oldest unread item is overwritten
      this.readIdx = (this.readIdx + 1) % this.capacity;
    } else {
      this.count++;
    }
  }

  shift(): T | undefined {
    if (this.count === 0) return undefined;

    const item = this.buffer[this.readIdx];
    this.buffer[this.readIdx] = undefined; // Release reference for GC
    this.readIdx = (this.readIdx + 1) % this.capacity;
    this.count--;
    return item;
  }

  peek(): T | undefined {
    return this.count === 0 ? undefined : this.buffer[this.readIdx];
  }

  toArray(): T[] {
    const out: T[] = [];
    for (let i = 0; i < this.count; i++) {
      out.push(this.buffer[(this.readIdx + i) % this.capacity] as T);
    }
    return out;
  }

  clear(): void {
    this.buffer.fill(undefined);
    this.readIdx = 0;
    this.writeIdx = 0;
    this.count = 0;
  }
}
