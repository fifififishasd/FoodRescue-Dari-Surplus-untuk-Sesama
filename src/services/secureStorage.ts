import * as SecureStore from 'expo-secure-store';

const OPTS: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};

export async function saveSecret(key: string, value: string): Promise<boolean> {
  try {
    await SecureStore.setItemAsync(key, value, OPTS);
    return true;
  } catch (e) {
    console.warn('[secureStorage] save failed', e);
    return false;
  }
}

export async function readSecret(key: string): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(key, OPTS);
  } catch {
    return null;
  }
}

export async function deleteSecret(key: string): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(key, OPTS);
  } catch {
    /* abaikan */
  }
}

// Contoh kunci: simpan token & NIK/ID penerima (bukan di AsyncStorage / kode)
export const SECURE_KEYS = { authToken: 'auth_token', recipientId: 'recipient_id' } as const;
