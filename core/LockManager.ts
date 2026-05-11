/**
 * CHRONOS LOCK MANAGER
 * 
 * TASK: 
 * 1. Implement a distributed lock with TTL.
 * 2. Currently, it just uses a Map which is NOT distributed.
 * 3. Fix the 'double spend' vulnerability by implementing version-based acquisition.
 */

export interface Lock {
  id: string;
  owner: string;
  expiresAt: number;
  version: number;
}

export class LockManager {
  private locks: Map<string, Lock> = new Map();

  /**
   * ACQUIRE LOCK
   * Currently broken: Doesn't check for expiration properly and lacks version control.
   */
  async acquire(id: string, owner: string, ttlMs: number = 5000): Promise<boolean> {
    const existing = this.locks.get(id);
    
    // TODO: Implement expiration check
    // if (existing && existing.expiresAt > Date.now()) { ... }

    // BUG: Potential Race Condition here if multiple nodes call this
    this.locks.set(id, {
      id,
      owner,
      expiresAt: Date.now() + ttlMs,
      version: (existing?.version || 0) + 1
    });

    return true; 
  }

  /**
   * RELEASE LOCK
   */
  async release(id: string, owner: string): Promise<boolean> {
    const lock = this.locks.get(id);
    if (!lock || lock.owner !== owner) return false;
    
    this.locks.delete(id);
    return true;
  }
}
