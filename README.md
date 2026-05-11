# The Chronos Protocol: Distributed Consistency & Real-Time Observability

## Overview
You are the Lead Systems Engineer at **Aetheris Finance**, a high-frequency trading firm. Our core event-bus, `Chronos`, is currently failing under load. We've recovered a snapshot of the codebase, but it's riddled with race conditions, architectural bottlenecks, and memory leaks.

Your task is to stabilize the system, implement a new binary transport protocol, and build a high-performance observability dashboard that can handle millions of events per minute.

## Tech Stack
- **Engine**: Node.js (v18+)
- **Logic**: TypeScript
- **API**: Express
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Build**: Vite & Webpack (Legacy Migration)

---

## The Challenge: 6 Critical Tasks

### 1. The Distributed Lock Manager (TypeScript/Node.js)
The current ledger allows for "Double Spending" because the lock manager isn't distributed.
- **Task**: Implement a TTL-based (Time-To-Live) distributed locking mechanism in `core/LockManager.ts`.
- **Constraint**: It must support "Optimistic Locking" with versioning to handle high-concurrency updates without deadlocking.

### 2. Custom Binary Protocol (Buffer/Node.js)
JSON-over-WebSockets is killing our throughput. 80% of our bandwidth is spent on key-names.
- **Task**: Implement a custom binary parser in `core/ProtocolParser.ts`.
- **Packet Structure**:
  - `Header`: 0xAA 0xBB (2 bytes)
  - `Sequence`: Uint32 (4 bytes)
  - `Type`: Uint8 (1 byte: 0=Trade, 1=System, 2=Error)
  - `Payload`: XOR-encoded with sequence key.
- **Goal**: Replace the JSON stringify/parse loop with a raw Buffer-based stream.

### 3. Vector Clock Synchronization (Distributed Logic)
Events from Node-A and Node-B are arriving out of order.
- **Task**: Implement **Vector Clocks** in `shared/VectorClock.ts` to determine the partial ordering of events.
- **Logic**: When a node receives an event, it must merge the clock and detect if the event is "Concurrent", "Causal", or "Stale".

### 4. Zero-Drop Dashboard (React/Tailwind)
The UI freezes when we hit 10,000 updates per second.
- **Task**: Optimize `dashboard/ObservabilityMap.tsx` to handle massive state updates.
- **Constraint**: Use `useMemo`, `useCallback`, and potentially a custom `Virtual List` or `Canvas` layer to ensure 60FPS rendering during a market surge.

### 5. HMAC Security Middleware (Express/Node.js)
Inter-node communication is currently unencrypted and vulnerable to replay attacks.
- **Task**: Create a `SecurityMiddleware.ts` that validates every incoming request using an HMAC-SHA256 signature and a sliding timestamp window (max 5s skew).

### 6. The Build Migration (Webpack -> Vite)
The project is in the middle of a build system migration. The dashboard currently uses a broken Webpack config.
- **Task**: Fully migrate the dashboard build process to **Vite**. Fix the broken environment variable injection and the Tailwind JIT compilation issues.

---

## Getting Started
1. Run `npm install` in the root.
2. Launch everything: `npm run dev`
3. (Optional) Run individual services:
   - Engine: `npm run start:engine`
   - API: `npm run start:api`
   - Dashboard: `npm run start:dashboard`
4. Run the stress tests: `npm run test:stress`

## Evaluation Criteria
- **Correctness**: Does the ledger stop double-spending?
- **Performance**: Does the binary parser actually reduce memory overhead?
- **Resilience**: Can the system recover from out-of-order vector clock events?
- **Code Quality**: Clean, documented TypeScript with proper error handling.

**Good luck, Engineer. The markets are waiting.**
