import aesjs from "aes-js";

// The demonstration key produces non-functional QR codes.
const DEMO_KEY = "DEMOKEY123456789";

export function demoPayload(station) {
    const key = aesjs.utils.utf8.toBytes(DEMO_KEY);
    const input = aesjs.padding.pkcs7.pad(aesjs.utils.utf8.toBytes(station.trim()));
    const bytes = new aesjs.ModeOfOperation.ecb(key).encrypt(input);
    return btoa(String.fromCharCode(...bytes));
}
