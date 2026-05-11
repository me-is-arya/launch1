import { LockManager } from '../core/LockManager';
import { ProtocolParser, PacketType } from '../core/ProtocolParser';
import { VectorClock } from '../shared/VectorClock';

describe('Chronos Protocol Stress Tests', () => {
  
  describe('Distributed Lock Reliability', () => {
    it('should prevent double-acquisition under high concurrency', async () => {
      const lm = new LockManager();
      const results = await Promise.all([
        lm.acquire('resource_1', 'node_a'),
        lm.acquire('resource_1', 'node_b'),
        lm.acquire('resource_1', 'node_c')
      ]);

      // Only one node should have the lock
      const successCount = results.filter(r => r === true).length;
      expect(successCount).toBe(1);
    });

    it('should auto-release locks after TTL', async () => {
      const lm = new LockManager();
      await lm.acquire('expiring_resource', 'node_a', 100);
      
      // Wait for TTL
      await new Promise(r => setTimeout(r, 150));
      
      const canAcquireAgain = await lm.acquire('expiring_resource', 'node_b');
      expect(canAcquireAgain).toBe(true);
    });
  });

  describe('Binary Protocol Efficiency', () => {
    it('should decode a valid binary packet', () => {
      const parser = new ProtocolParser();
      // Manual buffer creation simulating the expected protocol
      const buffer = Buffer.alloc(13);
      buffer.writeUInt16BE(0xAABB, 0);
      buffer.writeUInt32BE(12345, 2);
      buffer.writeUInt8(PacketType.TRADE, 6);
      
      // XOR encoded 'OK' (simulated)
      const payload = Buffer.from("OK");
      payload.copy(buffer, 7);

      const packet = parser.decode(buffer);
      expect(packet.sequence).toBe(12345);
      expect(packet.type).toBe(PacketType.TRADE);
    });
  });

  describe('Vector Clock Consistency (Goal #3)', () => {
    it('should correctly identify causal relationships', () => {
      const clockA = new VectorClock('node_a');
      clockA.tick(); // [A:1]
      
      const remoteClock = new Map([['node_a', 1]]);
      
      // A second clock at B that has seen A's event
      const clockB = new VectorClock('node_b');
      clockB.merge(remoteClock);
      clockB.tick(); // [A:1, B:1]

      // ClockB should be "After" clockA
      expect(clockB.compare(new Map([['node_a', 1]]))).toBe(1);
    });

    it('should detect concurrent events (conflicts)', () => {
      const clockA = new Map([['node_a', 1], ['node_b', 0]]);
      const clockB = new Map([['node_a', 0], ['node_b', 1]]);
      
      const vc = new VectorClock('node_a');
      expect(vc.compare(clockB)).toBe(0); // Concurrent
    });
  });
});
