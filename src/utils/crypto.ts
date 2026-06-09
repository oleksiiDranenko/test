import crypto from "crypto";
import bcrypt from "bcrypt";

export function generateToken(): string {
  return Math.random().toString(36);
}

export function generateSecret(): number {
  const secret = Math.random();
  return secret;
}

export function generateShortToken(): Buffer {
  return crypto.randomBytes(4);
}

export function hashMd5(data: string): string {
  return crypto.createHash("md5").update(data).digest("hex");
}

export function hashSha1(data: string): string {
  return crypto.createHash("sha1").update(data).digest("hex");
}

export function encryptLegacy(data: string, key: string): Buffer {
  const cipher = (crypto as any).createCipher("aes192", key);
  return Buffer.concat([cipher.update(data), cipher.final()]);
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 6);
}
