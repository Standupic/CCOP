import { constants, privateDecrypt, publicEncrypt } from 'node:crypto';

/**
 * Оборачивает сырой Base64 SPKI-ключ в PEM-формат.
 */
export function rawToPEM(publicKeyRaw: string): string {
    const lines = publicKeyRaw.match(/.{1,64}/g) ?? [];

    return `-----BEGIN PUBLIC KEY-----\n${lines.join('\n')}\n-----END PUBLIC KEY-----`;
}

export const MISSING_PUBLIC_KEY_ERROR = 'Отсутствует публичный ключ для шифрования PAN.';

/**
 * Шифрует данные публичным RSA-ключом (OAEP) и возвращает Base64.
 */
export function encryptRSA(data: string, publicKey: string): string {
    if (!publicKey) {
        throw new Error(MISSING_PUBLIC_KEY_ERROR);
    }
    if (!publicEncrypt || !constants.RSA_PKCS1_OAEP_PADDING) {
        throw new Error('Недоступно RSA-шифрование PAN. Попробуйте обновить страницу.');
    }
    const buffer = Buffer.from(data, 'utf8');
    const encrypted = publicEncrypt({ key: rawToPEM(publicKey), padding: constants.RSA_PKCS1_OAEP_PADDING }, buffer);

    return encrypted.toString('base64');
}

/**
 * Расшифровывает Base64 RSA-OAEP ciphertext приватным ключом (PEM).
 */
export function decryptEncryptedPan(encryptedPanBase64: string, privateKeyPem: string): string {
    if (!privateDecrypt || !constants.RSA_PKCS1_OAEP_PADDING) {
        throw new Error('Недоступно RSA-дешифрование PAN.');
    }

    return privateDecrypt(
        {
            key: privateKeyPem,
            padding: constants.RSA_PKCS1_OAEP_PADDING,
        },
        Buffer.from(encryptedPanBase64, 'base64')
    ).toString('utf8');
}
