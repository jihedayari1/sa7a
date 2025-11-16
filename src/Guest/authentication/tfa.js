// authentication/tfa.js
import QRCode from 'qrcode';

// Generate a secret key for TFA
export function generateTFASecret() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let secret = '';
  for (let i = 0; i < 32; i++) {
    secret += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return secret;
}

// Generate QR code for authenticator app
export async function generateQRCode(secret, username, issuer = 'Recrutopia') {
  const otpauth = `otpauth://totp/${issuer}:${username}?secret=${secret}&issuer=${issuer}`;
  return await QRCode.toDataURL(otpauth);
}

// TOTP verification using Web Crypto API - WILL MATCH AUTHENTICATOR APPS
export async function verifyTFACode(secret, code) {
  try {
    console.log("🔐 Verifying code:", code, "for secret:", secret);
    
    if (!code || code.length !== 6 || !/^\d+$/.test(code)) {
      return false;
    }
    
    // Get current and adjacent time windows (standard TOTP uses 30-second windows)
    const timeWindow = Math.floor(Date.now() / 1000 / 30);
    
    // Check current, previous, and next time windows (standard practice)
    for (let i = -1; i <= 1; i++) {
      const testCode = await generateTOTP(secret, timeWindow + i);
      console.log(`🔐 Testing window ${i}: ${testCode}`);
      
      if (testCode === code) {
        console.log("✅ Code matched!");
        return true;
      }
    }
    
    console.log("❌ No match found");
    return false;
  } catch (error) {
    console.error("❌ TFA verification error:", error);
    return false;
  }
}

// TOTP generator using Web Crypto API - STANDARD RFC 6238 COMPLIANT
async function generateTOTP(secret, timeWindow) {
  // Base32 decoding (authenticator apps use base32)
  const keyBytes = base32Decode(secret);
  
  // Convert time to 8-byte buffer (big-endian) - RFC 6238 standard
  const timeBytes = new ArrayBuffer(8);
  const timeView = new DataView(timeBytes);
  let timeBigInt = BigInt(timeWindow);
  
  for (let i = 7; i >= 0; i--) {
    timeView.setUint8(i, Number(timeBigInt & 0xFFn));
    timeBigInt >>= 8n;
  }
  
  // HMAC-SHA1 - This is the standard algorithm authenticator apps use
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-1' },
    false,
    ['sign']
  );
  
  const hmac = await crypto.subtle.sign('HMAC', cryptoKey, timeBytes);
  const hmacBytes = new Uint8Array(hmac);
  
  // Dynamic truncation (RFC 4226) - Standard TOTP method
  const offset = hmacBytes[hmacBytes.length - 1] & 0xf;
  const binary = 
    ((hmacBytes[offset] & 0x7f) << 24) |
    ((hmacBytes[offset + 1] & 0xff) << 16) |
    ((hmacBytes[offset + 2] & 0xff) << 8) |
    (hmacBytes[offset + 3] & 0xff);
  
  // Get 6-digit code - Standard TOTP output
  const code = binary % 1000000;
  return code.toString().padStart(6, '0');
}

// Base32 decoding - Standard base32 used by authenticator apps
function base32Decode(base32) {
  const base32Chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let bits = '';
  
  // Convert base32 to binary string
  for (let i = 0; i < base32.length; i++) {
    const val = base32Chars.indexOf(base32[i]);
    if (val === -1) throw new Error('Invalid base32 character');
    bits += val.toString(2).padStart(5, '0');
  }
  
  // Convert binary string to bytes
  const bytes = new Uint8Array(Math.floor(bits.length / 8));
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(bits.substr(i * 8, 8), 2);
  }
  
  return bytes;
}

// Helper function to get current expected code (for debugging)
export async function getCurrentCode(secret) {
  const timeWindow = Math.floor(Date.now() / 1000 / 30);
  return await generateTOTP(secret, timeWindow);
}