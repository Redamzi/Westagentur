import crypto from 'node:crypto';

const MAX_AGE_SECONDS = 60;
const RELOAD_AFTER_MS = 30_000;

export const bodyHash = (raw) => crypto.createHash('sha256').update(raw).digest('hex');

/** The signed text: method, path with query, time and hash of the body. */
export const signedText = ({ method, url, time, hash }) => [method, url, time, hash].join('\n');

/**
 * Checks requests from the central dashboard (admin.westagentur.de). It signs them with its own
 * Ed25519 key; we only load the public key from there over HTTPS, so there is no shared secret.
 * If a signature does not match, the key is loaded again (at most every 30 s) in case it changed.
 */
export const createSignatureCheck = ({ keyUrl, fetchImpl = globalThis.fetch, logger = console, now = () => new Date() }) => {
  let key;
  let loadedAt = -Infinity;

  const loadKey = async () => {
    if (now().getTime() - loadedAt < RELOAD_AFTER_MS) return;
    loadedAt = now().getTime();
    try {
      const res = await fetchImpl(keyUrl, { redirect: 'error', signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const next = crypto.createPublicKey(await res.text());
      if (next.asymmetricKeyType !== 'ed25519') throw new Error('unexpected key type');
      key = next;
    } catch (err) {
      logger.error('[admin] public key of the dashboard not loaded:', err.message);
    }
  };

  return async (req) => {
    const signature = req.headers['x-wa-signature'];
    const time = String(req.headers['x-wa-time'] ?? '');
    const hash = String(req.headers['x-wa-body'] ?? '');
    if (!keyUrl || !signature || !/^\d{1,12}$/.test(time) || !/^[0-9a-f]{64}$/.test(hash)) return false;
    if (Math.abs(now().getTime() / 1000 - Number(time)) > MAX_AGE_SECONDS) return false;

    const data = Buffer.from(signedText({ method: req.method, url: req.url, time, hash }));
    const matches = () => Boolean(key) && crypto.verify(null, data, key, Buffer.from(String(signature), 'base64'));
    if (!matches()) {
      await loadKey();
      if (!matches()) return false;
    }
    req.signedBodyHash = hash; // readJson compares it with the body actually received
    return true;
  };
};
