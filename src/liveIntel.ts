export interface LiveModelIntel {
  /** Normalized name key */
  key: string;
  /** Live prompt price in USD per 1M tokens (from OpenRouter) */
  promptPer1M?: number;
  /** Live completion price in USD per 1M tokens (from OpenRouter) */
  completionPer1M?: number;
  /** True if OpenRouter lists both prompt & completion as 0 */
  isFree?: boolean;
  /** Artificial Analysis Intelligence Index */
  intelligenceIndex?: number;
  /** Artificial Analysis blended price USD per 1M tokens */
  aaBlendedPrice?: number;
  /** Artificial Analysis output speed (tokens/sec) */
  outputSpeed?: number;
  /** Artificial Analysis latency / TTFT (seconds) */
  latency?: number;
  /** Artificial Analysis model page URL */
  aaUrl?: string;
}

export interface LiveIntelSnapshot {
  fetchedAt: number;
  openRouterById: Record<string, { promptPer1M: number; completionPer1M: number; isFree: boolean; contextLength?: number }>;
  aaBySlug: Record<string, LiveModelIntel>;
  usageUrls: Record<string, string>;
}

/** Direct usage / billing / credits dashboard URLs per provider id. */
export const PROVIDER_USAGE_URLS: Record<string, string> = {
  openrouter: 'https://openrouter.ai/settings/credits',
  nvidia: 'https://build.nvidia.com/settings/api-keys',
  anthropic: 'https://console.anthropic.com/settings/usage',
  openai: 'https://platform.openai.com/usage',
  google: 'https://aistudio.google.com/usage',
  'google-openai': 'https://aistudio.google.com/usage',
  xai: 'https://console.x.ai/',
  groq: 'https://console.groq.com/settings/limits',
  cerebras: 'https://cloud.cerebras.ai/platform',
  together: 'https://api.together.xyz/settings/billing',
  fireworks: 'https://fireworks.ai/account/billing',
  deepseek: 'https://platform.deepseek.com/usage',
  mistral: 'https://console.mistral.ai/billing',
  codestral: 'https://console.mistral.ai/billing',
  cohere: 'https://dashboard.cohere.com/billing',
  perplexity: 'https://www.perplexity.ai/settings/api',
  huggingface: 'https://huggingface.co/settings/billing',
  deepinfra: 'https://deepinfra.com/dash/usage',
  novita: 'https://novita.ai/billing',
  sambanova: 'https://cloud.sambanova.ai/plans/billing',
  'workers-ai': 'https://dash.cloudflare.com/?to=/:account/ai/workers-ai',
  'github-models': 'https://github.com/settings/billing',
  siliconflow: 'https://cloud.siliconflow.cn/expensebill',
  'siliconflow-cn': 'https://cloud.siliconflow.cn/expensebill',
  nebius: 'https://studio.nebius.ai/settings/billing',
  hyperbolic: 'https://app.hyperbolic.xyz/billing',
  chutes: 'https://chutes.ai/app',
  requesty: 'https://app.requesty.ai/usage',
  nanogpt: 'https://nano-gpt.com/balance',
  helicone: 'https://us.helicone.ai/dashboard',
  'vercel-gateway': 'https://vercel.com/dashboard',
  kimi: 'https://platform.moonshot.cn/console/account',
  minimax: 'https://platform.minimaxi.com/user-center/payment/balance',
  bigmodel: 'https://bigmodel.cn/finance/overview',
  zai: 'https://z.ai/manage-apikey/subscription',
  'zai-openai': 'https://z.ai/manage-apikey/subscription',
  yi: 'https://platform.lingyiwanwu.com/billing',
  stepfun: 'https://platform.stepfun.com/account',
  'xiaomi-mimo': 'https://platform.xiaomimimo.com/',
  volcengine: 'https://console.volcengine.com/ark',
  dashscope: 'https://modelstudio.console.alibabacloud.com/',
  'dashscope-cn': 'https://bailian.console.aliyun.com/',
  modelscope: 'https://modelscope.cn/my/myaccesstoken',
  pollinations: 'https://auth.pollinations.ai/',
  friendli: 'https://suite.friendli.ai/billing',
  kluster: 'https://platform.kluster.ai/billing',
  ovhcloud: 'https://www.ovh.com/manager/',
  'inference-net': 'https://inference.net/dashboard/billing',
  targon: 'https://targon.com/dashboard',
  glhf: 'https://glhf.chat/users/settings/api',
  venice: 'https://venice.ai/settings/api',
  baseten: 'https://app.baseten.co/settings/billing',
  lambda: 'https://cloud.lambdalabs.com/usage',
  featherless: 'https://featherless.ai/account/billing',
  arcee: 'https://conductor.arcee.ai/',
  ai21: 'https://studio.ai21.com/account/billing',
  upstage: 'https://console.upstage.ai/billing',
  scaleway: 'https://console.scaleway.com/billing/overview',
  opencode: 'https://opencode.ai/auth',
  zen: 'https://opencode.ai/auth',
  'opencode-go': 'https://opencode.ai/auth',
};

const CACHE_TTL_MS = 60 * 60 * 1000;
const EMPTY_CACHE_RETRY_MS = 60 * 1000;
let cachedSnapshot: LiveIntelSnapshot | undefined;
let inflight: Promise<LiveIntelSnapshot> | undefined;

export function normalizeModelKey(raw: string): string {
  return String(raw || '')
    .toLowerCase()
    .replace(/:free$/i, '')
    .replace(/\s*\((?:free|off|minimal|low|medium|high|xhigh|max|thinking|reasoning|non-reasoning)\)\s*$/gi, '')
    .replace(/^(openrouter|nvidia|anthropic|google|openai|groq|cerebras|together|fireworks|deepseek|mistral|xai)\//i, '')
    .replace(/^[a-z0-9._-]+\//, '')
    .replace(/[^a-z0-9]+/g, '');
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number.parseInt(code, 10);
      return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '';
    });
}

async function fetchOpenRouterModels(): Promise<LiveIntelSnapshot['openRouterById']> {
  const out: LiveIntelSnapshot['openRouterById'] = {};
  try {
    const res = await fetch('https://openrouter.ai/api/v1/models', { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return out;
    const json = (await res.json()) as {
      data?: Array<{ id?: string; context_length?: number; pricing?: { prompt?: string; completion?: string } }>;
    };
    for (const item of json.data || []) {
      if (!item.id) continue;
      const isTaggedFree = item.id.endsWith(':free');
      const prompt = item.pricing?.prompt != null ? Number(item.pricing.prompt) : NaN;
      const completion = item.pricing?.completion != null ? Number(item.pricing.completion) : NaN;
      const validPricing = Number.isFinite(prompt) && Number.isFinite(completion) && prompt >= 0 && completion >= 0;
      if (!validPricing && !isTaggedFree) continue;
      const promptPer1M = validPricing ? +(prompt * 1_000_000).toFixed(4) : 0;
      const completionPer1M = validPricing ? +(completion * 1_000_000).toFixed(4) : 0;
      out[item.id] = {
        promptPer1M,
        completionPer1M,
        isFree: isTaggedFree || (promptPer1M === 0 && completionPer1M === 0),
        contextLength: typeof item.context_length === 'number' && item.context_length > 0 ? item.context_length : undefined,
      };
    }
  } catch {
    // Keep partial/empty data if offline
  }
  return out;
}

export function parseArtificialAnalysisHtml(html: string): LiveIntelSnapshot['aaBySlug'] {
  const out: LiveIntelSnapshot['aaBySlug'] = {};
  const rowRe = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
  let m: RegExpExecArray | null;
  while ((m = rowRe.exec(html)) !== null) {
    const rowHtml = m[1];
    const linkMatch = /href="(\/models\/([^"?#]+))"/i.exec(rowHtml);
    if (!linkMatch) continue;
    const href = linkMatch[1];
    const slug = linkMatch[2];
    const cells = [...rowHtml.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((c) =>
      decodeHtmlEntities(c[1].replace(/<[^>]+>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim(),
    );
    if (cells.length < 5) continue;
    const name = cells[0].replace(/,?\s*Default Fallback$/i, '').trim();
    const iq = Number.parseFloat(cells[1].replace(/,/g, ''));
    const price = Number.parseFloat(cells[2].replace(/[^0-9.]/g, ''));
    const speed = Number.parseFloat(cells[3].replace(/,/g, ''));
    const latency = Number.parseFloat(cells[4].replace(/,/g, ''));
    const nameKey = normalizeModelKey(name);
    const slugKey = normalizeModelKey(slug);
    const primaryKey = nameKey || slugKey;
    if (!primaryKey) continue;
    const entry: LiveModelIntel = {
      key: primaryKey,
      intelligenceIndex: Number.isFinite(iq) && iq >= 0 ? iq : undefined,
      aaBlendedPrice: Number.isFinite(price) && price >= 0 ? price : undefined,
      outputSpeed: Number.isFinite(speed) && speed >= 0 ? speed : undefined,
      latency: Number.isFinite(latency) && latency >= 0 ? latency : undefined,
      aaUrl: `https://artificialanalysis.ai${href}`,
    };
    out[primaryKey] = entry;
    if (slugKey && slugKey !== primaryKey && !out[slugKey]) {
      out[slugKey] = { ...entry, key: slugKey };
    }
  }
  return out;
}

async function fetchArtificialAnalysisLeaderboard(): Promise<LiveIntelSnapshot['aaBySlug']> {
  try {
    const res = await fetch('https://artificialanalysis.ai/leaderboards/models', { signal: AbortSignal.timeout(10000) });
    if (!res.ok) return {};
    return parseArtificialAnalysisHtml(await res.text());
  } catch {
    // Keep partial/empty data if offline
    return {};
  }
}

export async function getLiveIntelSnapshot(forceRefresh = false): Promise<LiveIntelSnapshot> {
  if (!forceRefresh && cachedSnapshot) {
    const hasData =
      Object.keys(cachedSnapshot.openRouterById).length > 0 || Object.keys(cachedSnapshot.aaBySlug).length > 0;
    const ttl = hasData ? CACHE_TTL_MS : EMPTY_CACHE_RETRY_MS;
    if (Date.now() - cachedSnapshot.fetchedAt < ttl) {
      return cachedSnapshot;
    }
  }
  if (inflight) return inflight;
  inflight = (async () => {
    try {
      const [openRouterById, aaBySlug] = await Promise.all([
        fetchOpenRouterModels(),
        fetchArtificialAnalysisLeaderboard(),
      ]);
      const prev = cachedSnapshot;
      const mergedOpenRouter =
        Object.keys(openRouterById).length > 0 ? openRouterById : prev?.openRouterById || {};
      const mergedAa = Object.keys(aaBySlug).length > 0 ? aaBySlug : prev?.aaBySlug || {};
      cachedSnapshot = {
        fetchedAt: Date.now(),
        openRouterById: mergedOpenRouter,
        aaBySlug: mergedAa,
        usageUrls: PROVIDER_USAGE_URLS,
      };
      return cachedSnapshot;
    } finally {
      inflight = undefined;
    }
  })();
  return inflight;
}
