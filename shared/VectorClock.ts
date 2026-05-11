/**
 * CHRONOS VECTOR CLOCK
 * 
 * TASK:
 * Implement a vector clock to handle out-of-order distributed events.
 */

export type NodeID = string;

export class VectorClock {
  private clock: Map<NodeID, number> = new Map();

  constructor(public readonly nodeId: NodeID) {
    this.clock.set(nodeId, 0);
  }

  /**
   * INCREMENT local clock
   */
  tick() {
    const current = this.clock.get(this.nodeId) || 0;
    this.clock.set(this.nodeId, current + 1);
  }

  /**
   * MERGE with incoming clock
   */
  merge(remoteClock: Map<NodeID, number>) {
    // TODO: Update local vector clock values based on the maximum of each node
  }

  /**
   * COMPARE
   * Returns: -1 (Before), 0 (Concurrent), 1 (After)
   */
  compare(remoteClock: Map<NodeID, number>): number {
    // TODO: Implement comparison logic
    // If all keys in A are <= B and at least one is <, then A < B.
    return 0;
  }
}
