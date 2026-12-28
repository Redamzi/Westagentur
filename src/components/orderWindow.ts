/**
 * Order window of the shop (repo kundenwebseiten, same domain): loaded on the first click.
 * Prices, payment options and texts come from its server.
 */
interface OrderWindow { oeffnen: (options?: { vorlage?: string }) => void }
declare global {
  interface Window { SeoProduct?: OrderWindow; SEO_PRODUCT?: Record<string, unknown> }
}

const SETTINGS = '/vorlagen/bestellen/starter';
let loading: Promise<void> | undefined;

const load = async () => {
  const response = await fetch(SETTINGS, { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Order window: ${response.status}`);
  const { skript, einstellung } = await response.json();
  window.SEO_PRODUCT = { ...einstellung, farbe: '#1438f5' };
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = skript;
    script.onload = () => resolve();
    script.onerror = () => { script.remove(); reject(new Error('Order window: script')); };
    document.head.append(script);
  });
};

/** Opens the window; rejects when the shop cannot be reached. */
export const openOrderWindow = async () => {
  loading ??= load().catch((error) => { loading = undefined; throw error; });
  await loading;
  window.SeoProduct!.oeffnen();
};
