import { constants, publicEncrypt } from 'node:crypto';

/**
 * Оборачивает сырой Base64 SPKI-ключ в PEM-формат.
 */
export function rawToPEM(publicKeyRaw: string): string {
    const lines = publicKeyRaw.match(/.{1,64}/g) ?? [];

    return `-----BEGIN PUBLIC KEY-----\n${lines.join('\n')}\n-----END PUBLIC KEY-----`;
}

/**
 * Шифрует данные публичным RSA-ключом (PKCS#1 v1.5) и возвращает Base64.
 */
export function encryptRSA(data: string, publicKey: string): string {
    if (!publicEncrypt || !constants.RSA_PKCS1_PADDING) {
        throw new Error('Отсутвует приватный ключ для шифрования pan. Попробуйте обновить страницу.');
    }
    const buffer = Buffer.from(data, 'utf8');
    const encrypted = publicEncrypt({ key: rawToPEM(publicKey), padding: constants.RSA_PKCS1_PADDING }, buffer);

    return encrypted.toString('base64');
}
