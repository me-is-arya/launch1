/**
 * CHRONOS BINARY PROTOCOL PARSER
 * 
 * TASK:
 * 1. Implement encode/decode for the proprietary binary format.
 * 2. Header (2 bytes): 0xAA 0xBB
 * 3. Sequence (4 bytes): Uint32
 * 4. Type (1 byte)
 * 5. Payload (Rest): XOR-encoded with sequence
 */

export enum PacketType {
  TRADE = 0,
  SYSTEM = 1,
  ERROR = 2
}

export interface Packet {
  sequence: number;
  type: PacketType;
  payload: string;
}

export class ProtocolParser {
  /**
   * ENCODE
   * Returns a Buffer ready for transmission
   */
  encode(packet: Packet): Buffer {
    // TODO: Implement Buffer allocation and binary writing
    // Hint: Buffer.alloc(7 + packet.payload.length)
    return Buffer.from(JSON.stringify(packet)); // WRONG: This is JSON, not binary!
  }

  /**
   * DECODE
   */
  decode(data: Buffer): Packet {
    // TODO: Implement binary reading and XOR decoding
    // 1. Check Magic Header (0xAA 0xBB)
    // 2. Read Sequence (readUInt32BE)
    // 3. Read Type
    // 4. XOR decode the rest
    
    try {
        return JSON.parse(data.toString()); // WRONG: Implementation missing
    } catch {
        throw new Error("Malformed packet");
    }
  }
}
