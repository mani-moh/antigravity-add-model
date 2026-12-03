/** Shared provider presets. Existing saved models retain their historical wire format. */
export type ApiFormat = 'openai' | 'anthropic' | 'google';
export interface ProviderPreset {
  id: string;
  label: string;
  defaultUrl: string;
  apiFormat: ApiFormat;
  keyRequired: boolean;
  /** Optional: pricing info URL or known free tier details */
  pricingUrl?: string;
  /** Optional: Artificial Analysis or similar benchmark ranking source */
  benchmarkUrl?: string;
  /** Optional: category for grouping */
  category?: string;
}
const preset = (
  id: string,
  label: string,
  defaultUrl: string,
  apiFormat: ApiFormat = 'openai',
  keyRequired = true,
  pricingUrl?: string,
  benchmarkUrl?: string,
  category?: string,
): ProviderPreset => ({ id, label, defaultUrl, apiFormat, keyRequired, pricingUrl, benchmarkUrl, category });

export const PROVIDERS: readonly ProviderPreset[] = [
  // Major cloud providers
  preset('anthropic', 'Anthropic', 'https://api.anthropic.com/v1/messages', 'anthropic', true, 'https://www.anthropic.com/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=anthropic', 'Major Cloud'),
  preset('google', 'Google Gemini', 'https://generativelanguage.googleapis.com/v1beta', 'google', true, 'https://ai.google.dev/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=google', 'Major Cloud'),
  preset('google-cloudcode', 'Google Cloud Code account pool', 'https://daily-cloudcode-pa.googleapis.com', 'google', false, undefined, undefined, 'Major Cloud'),
  preset('openai', 'OpenAI', 'https://api.openai.com/v1/chat/completions', 'openai', true, 'https://openai.com/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=openai', 'Major Cloud'),
  preset('xai', 'xAI (Grok)', 'https://api.x.ai/v1/chat/completions', 'openai', true, 'https://x.ai/api#pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=xai', 'Major Cloud'),
  preset('cohere', 'Cohere (Trial free tier)', 'https://api.cohere.com/compatibility/v1/chat/completions', 'openai', true, 'https://cohere.com/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=cohere', 'Major Cloud'),
  preset('mistral', 'Mistral (Free tier)', 'https://api.mistral.ai/v1/chat/completions', 'openai', true, 'https://mistral.ai/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=mistral', 'Major Cloud'),
  preset('codestral', 'Codestral (Free tier)', 'https://codestral.mistral.ai/v1/chat/completions', 'openai', true, 'https://mistral.ai/pricing', undefined, 'Major Cloud'),
  preset('deepseek', 'DeepSeek', 'https://api.deepseek.com/v1/chat/completions', 'openai', true, 'https://api-docs.deepseek.com/quick_start/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=deepseek', 'Major Cloud'),
  preset('kimi', 'Moonshot / Kimi', 'https://api.moonshot.ai/v1/chat/completions', 'openai', true, 'https://platform.moonshot.cn/docs/pricing', undefined, 'Major Cloud'),
  preset('minimax', 'MiniMax', 'https://api.minimax.io/anthropic/v1/messages', 'anthropic', true, 'https://api.minimax.io/documents', undefined, 'Major Cloud'),
  preset('zai', 'Z.AI (Anthropic)', 'https://api.z.ai/api/anthropic/v1/messages', 'anthropic', true, 'https://www.z.ai/pricing', undefined, 'Major Cloud'),
  preset('bigmodel', 'Zhipu BigModel (Free GLM-Flash)', 'https://open.bigmodel.cn/api/paas/v4/chat/completions', 'openai', true, 'https://bigmodel.cn/pricing', undefined, 'Major Cloud'),
  preset('zai-openai', 'Z.AI OpenAI (Free GLM-Flash)', 'https://api.z.ai/api/paas/v4/chat/completions', 'openai', true, 'https://www.z.ai/pricing', undefined, 'Major Cloud'),
  preset('yi', '01.AI / Yi', 'https://api.lingyiwanwu.com/v1/chat/completions', 'openai', true, 'https://platform.lingyiwanwu.com/docs/pricing', undefined, 'Major Cloud'),
  preset('stepfun', 'StepFun', 'https://api.stepfun.com/v1/chat/completions', 'openai', true, 'https://platform.stepfun.com/pricing', undefined, 'Major Cloud'),
  preset('xiaomi-mimo', 'Xiaomi MiMo', 'https://api.xiaomimimo.com/v1/chat/completions', 'openai', true, 'https://api.xiaomimimo.com/pricing', undefined, 'Major Cloud'),
  preset('volcengine', 'Volcengine Ark (Doubao)', 'https://ark.cn-beijing.volces.com/api/v3/chat/completions', 'openai', true, 'https://www.volcengine.com/docs/82379/1131058', undefined, 'Major Cloud'),
  preset('dashscope', 'Alibaba Cloud Model Studio (International)', 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions', 'openai', true, 'https://help.aliyun.com/zh/dashscope/developer-reference/api-pricing', undefined, 'Major Cloud'),
  preset('dashscope-cn', 'Alibaba Cloud DashScope (China)', 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', 'openai', true, 'https://help.aliyun.com/zh/dashscope/developer-reference/api-pricing', undefined, 'Major Cloud'),
  preset('modelscope', 'ModelScope (Free API tier)', 'https://api-inference.modelscope.cn/v1/chat/completions', 'openai', true, 'https://modelscope.cn/pricing', undefined, 'Major Cloud'),
  preset('fireworks', 'Fireworks AI', 'https://api.fireworks.ai/inference/v1/chat/completions', 'openai', true, 'https://fireworks.ai/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=fireworks', 'Major Cloud'),
  preset('together', 'Together AI', 'https://api.together.ai/v1/chat/completions', 'openai', true, 'https://www.together.ai/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=together', 'Major Cloud'),
  preset('perplexity', 'Perplexity (Sonar)', 'https://api.perplexity.ai/chat/completions', 'openai', true, 'https://docs.perplexity.ai/docs/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=perplexity', 'Major Cloud'),
  preset('groq', 'Groq (Free tier)', 'https://api.groq.com/openai/v1/chat/completions', 'openai', true, 'https://console.groq.com/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=groq', 'Major Cloud'),
  preset('cerebras', 'Cerebras (Free tier)', 'https://api.cerebras.ai/v1/chat/completions', 'openai', true, 'https://cloud.cerebras.ai/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=cerebras', 'Major Cloud'),
  preset('sambanova', 'SambaNova (Free tier)', 'https://api.sambanova.ai/v1/chat/completions', 'openai', true, 'https://cloud.sambanova.ai/pricing', undefined, 'Major Cloud'),
  preset('nvidia', 'NVIDIA NIM (Free tier)', 'https://integrate.api.nvidia.com/v1/chat/completions', 'openai', true, 'https://build.nvidia.com/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=nvidia', 'Major Cloud'),
  preset('google-openai', 'Google Gemini (OpenAI compatible / Free tier)', 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', 'openai', true, 'https://ai.google.dev/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=google', 'Major Cloud'),
  preset('github-models', 'GitHub Models (Free with GitHub PAT)', 'https://models.github.ai/inference/chat/completions', 'openai', true, 'https://github.com/marketplace/models', undefined, 'Major Cloud'),
  preset('workers-ai', 'Cloudflare Workers AI (Free daily quota)', 'https://api.cloudflare.com/client/v4/accounts/ACCOUNT_ID/ai/v1/chat/completions', 'openai', true, 'https://developers.cloudflare.com/workers-ai/platform/pricing/', undefined, 'Major Cloud'),

  // Free tier / router providers
  preset('openrouter', 'OpenRouter (Free models & router)', 'https://openrouter.ai/api/v1/chat/completions', 'openai', true, 'https://openrouter.ai/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=openrouter', 'Free Tier / Router'),
  preset('pollinations', 'Pollinations.AI (Free tier)', 'https://gen.pollinations.ai/v1/chat/completions', 'openai', false, 'https://pollinations.ai/pricing', undefined, 'Free Tier / Router'),
  preset('requesty', 'Requesty (Free tier router)', 'https://router.requesty.ai/v1/chat/completions', 'openai', true, 'https://requesty.ai/pricing', undefined, 'Free Tier / Router'),
  preset('huggingface', 'Hugging Face Inference Providers (Free tier)', 'https://router.huggingface.co/v1/chat/completions', 'openai', true, 'https://huggingface.co/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=huggingface', 'Free Tier / Router'),
  preset('chutes', 'Chutes AI (Free tier)', 'https://llm.chutes.ai/v1/chat/completions', 'openai', true, 'https://chutes.ai/pricing', undefined, 'Free Tier / Router'),
  preset('hyperbolic', 'Hyperbolic (Free credits)', 'https://api.hyperbolic.xyz/v1/chat/completions', 'openai', true, 'https://hyperbolic.xyz/pricing', undefined, 'Free Tier / Router'),
  preset('nebius', 'Nebius AI Studio (Free credits)', 'https://api.studio.nebius.ai/v1/chat/completions', 'openai', true, 'https://studio.nebius.ai/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=nebius', 'Free Tier / Router'),
  preset('deepinfra', 'DeepInfra', 'https://api.deepinfra.com/v1/openai/chat/completions', 'openai', true, 'https://deepinfra.com/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=deepinfra', 'Free Tier / Router'),
  preset('novita', 'Novita AI', 'https://api.novita.ai/openai/v1/chat/completions', 'openai', true, 'https://novita.ai/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=novita', 'Free Tier / Router'),
  preset('friendli', 'FriendliAI (Free serverless credits)', 'https://api.friendli.ai/serverless/v1/chat/completions', 'openai', true, 'https://friendli.ai/pricing', undefined, 'Free Tier / Router'),
  preset('kluster', 'Kluster.ai (Free tier)', 'https://api.kluster.ai/v1/chat/completions', 'openai', true, 'https://kluster.ai/pricing', undefined, 'Free Tier / Router'),
  preset('ovhcloud', 'OVHcloud AI Endpoints (Free tier)', 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions', 'openai', true, 'https://www.ovhcloud.com/en/ai/pricing/', undefined, 'Free Tier / Router'),
  preset('inference-net', 'Inference.net (Free credits)', 'https://api.inference.net/v1/chat/completions', 'openai', true, 'https://inference.net/pricing', undefined, 'Free Tier / Router'),
  preset('targon', 'Targon Serverless', 'https://api.targon.com/v1/chat/completions', 'openai', true, 'https://targon.com/pricing', undefined, 'Free Tier / Router'),
  preset('glhf', 'GLHF.chat', 'https://glhf.chat/api/openai/v1/chat/completions', 'openai', true, 'https://glhf.chat/pricing', undefined, 'Free Tier / Router'),
  preset('venice', 'Venice AI', 'https://api.venice.ai/api/v1/chat/completions', 'openai', true, 'https://venice.ai/pricing', undefined, 'Free Tier / Router'),
  preset('baseten', 'Baseten Model APIs (Free credits)', 'https://inference.baseten.co/v1/chat/completions', 'openai', true, 'https://www.baseten.co/pricing', undefined, 'Free Tier / Router'),
  preset('lambda', 'Lambda Inference', 'https://api.lambda.ai/v1/chat/completions', 'openai', true, 'https://lambda.ai/pricing', undefined, 'Free Tier / Router'),
  preset('featherless', 'Featherless AI', 'https://api.featherless.ai/v1/chat/completions', 'openai', true, 'https://featherless.ai/pricing', undefined, 'Free Tier / Router'),
  preset('arcee', 'Arcee AI', 'https://api.arcee.ai/api/v1/chat/completions', 'openai', true, 'https://www.arcee.ai/pricing', undefined, 'Free Tier / Router'),
  preset('ai21', 'AI21 Labs (Free trial credits)', 'https://api.ai21.com/studio/v1/chat/completions', 'openai', true, 'https://www.ai21.com/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=ai21', 'Free Tier / Router'),
  preset('nanogpt', 'NanoGPT', 'https://nano-gpt.com/api/v1/chat/completions', 'openai', true, 'https://nano-gpt.com/pricing', undefined, 'Free Tier / Router'),
  preset('helicone', 'Helicone AI Gateway', 'https://ai-gateway.helicone.ai/v1/chat/completions', 'openai', true, 'https://helicone.ai/pricing', undefined, 'Free Tier / Router'),
  preset('vercel-gateway', 'Vercel AI Gateway (Free credits)', 'https://ai-gateway.vercel.sh/v1/chat/completions', 'openai', true, 'https://vercel.com/ai-gateway/pricing', undefined, 'Free Tier / Router'),
  preset('upstage', 'Upstage Solar (Free credits)', 'https://api.upstage.ai/v1/chat/completions', 'openai', true, 'https://www.upstage.ai/pricing', undefined, 'Free Tier / Router'),
  preset('scaleway', 'Scaleway Generative APIs (Free credits)', 'https://api.scaleway.ai/v1/chat/completions', 'openai', true, 'https://www.scaleway.com/en/ai-generative-apis/pricing/', undefined, 'Free Tier / Router'),
  preset('siliconflow', 'SiliconFlow (International)', 'https://api.siliconflow.com/v1/chat/completions', 'openai', true, 'https://cloud.siliconflow.cn/pricing', 'https://artificialanalysis.ai/leaderboards/models?provider=siliconflow', 'Free Tier / Router'),
  preset('siliconflow-cn', 'SiliconFlow (China Free tier)', 'https://api.siliconflow.cn/v1/chat/completions', 'openai', true, 'https://cloud.siliconflow.cn/pricing', undefined, 'Free Tier / Router'),

  // Gateway / Proxy providers
  preset('opencode', 'OpenCode', 'https://opencode.ai/inference/openai/v1/chat/completions', 'openai', false, 'https://opencode.ai/pricing', undefined, 'Gateway / Proxy'),
  preset('zen', 'OpenCode Zen', 'https://opencode.ai/zen/v1/chat/completions', 'openai', false, 'https://opencode.ai/pricing', undefined, 'Gateway / Proxy'),
  preset('opencode-go', 'OpenCode Go', 'https://opencode.ai/inference/go/openai/v1/chat/completions', 'openai', false, 'https://opencode.ai/pricing', undefined, 'Gateway / Proxy'),
  preset('wafer', 'Wafer (custom endpoint)', '', 'anthropic', false, undefined, undefined, 'Gateway / Proxy'),

  // Local inference servers
  preset('ollama', 'Ollama (Local)', 'http://localhost:11434/v1/chat/completions', 'openai', false, undefined, undefined, 'Local'),
  preset('lmstudio', 'LM Studio (Local)', 'http://localhost:1234/v1/chat/completions', 'openai', false, undefined, undefined, 'Local'),
  preset('llamacpp', 'llama.cpp (Local)', 'http://localhost:8080/v1/chat/completions', 'openai', false, undefined, undefined, 'Local'),
  preset('vllm', 'vLLM (Local)', 'http://localhost:8000/v1/chat/completions', 'openai', false, undefined, undefined, 'Local'),
  preset('localai', 'LocalAI (Local)', 'http://localhost:8080/v1/chat/completions', 'openai', false, undefined, undefined, 'Local'),
  preset('tabby', 'TabbyAPI (Local)', 'http://localhost:5000/v1/chat/completions', 'openai', false, undefined, undefined, 'Local'),
  preset('textgen', 'Text Generation WebUI (Local)', 'http://localhost:5000/v1/chat/completions', 'openai', false, undefined, undefined, 'Local'),
  preset('litellm', 'LiteLLM (Local)', 'http://localhost:4000/v1/chat/completions', 'openai', false, undefined, undefined, 'Local'),
  preset('aphrodite', 'Aphrodite (Local)', 'http://localhost:2242/v1/chat/completions', 'openai', false, undefined, undefined, 'Local'),

  // Custom
  preset('custom', 'Custom endpoint', '', 'openai', false, undefined, undefined, 'Custom'),
];

export function getProvider(id: string): ProviderPreset | undefined {
  return PROVIDERS.find((provider) => provider.id === id);
}

// OpenCode documents free chat requests without Authorization and asks external
// coding agents to identify themselves, rather than impersonating its own CLI.
export const OPENCODE_USER_AGENT = 'antigravity-add-model/2.0.1';

export function isOpencodeProvider(provider?: string): boolean {
  return ['opencode', 'zen', 'opencode-go'].includes(provider || '');
}

/** Explicit providers may use a gateway; automatic detection requires the exact official origin. */
export function isOpencodeEndpoint(apiUrl: string, provider?: string): boolean {
  if (isOpencodeProvider(provider)) return true;
  try {
    const url = new URL(apiUrl);
    return url.origin === 'https://opencode.ai' && /^\/(?:inference|zen)(?:\/|$)/.test(url.pathname);
  } catch {
    return false;
  }
}

/** Classify access failures without exposing echoed credentials or provider response text. */
export function describeOpencodeAccessError(status: number, body = ''): string {
  if (status === 403 && /free tier can only be used from within opencode/i.test(body)) {
    return 'OpenCode restricts this free model to its own client (HTTP 403). Use the official OpenCode client or choose a model available to external clients through the OpenCode API.';
  }
  if (status === 401) {
    return 'OpenCode authentication rejected (HTTP 401). Add a valid OpenCode Console API key for paid models; keyless access is limited to the free chat models allowed by the service.';
  }
  return `OpenCode denied access (HTTP ${status}). Check the model, workspace permissions, and API key or Go subscription. Free pricing does not guarantee access from every client.`;
}

/** Explicit presets can use a proxy origin; only the official HTTPS origin is auto-detected. */
export function workersAiAccountPath(apiUrl: string, provider?: string): string | undefined {
  const url = new URL(apiUrl);
  if (
    provider !== 'workers-ai' &&
    !(url.origin === 'https://api.cloudflare.com' && /^\/client\/v4\/accounts\//.test(url.pathname))
  )
    return undefined;
  const match = url.pathname.match(/^(\/client\/v4\/accounts\/([^/]+)\/ai)\/v1(?:\/chat\/completions)?\/?$/);
  if (!match || !/^[a-f0-9]{32}$/i.test(match[2])) {
    throw new Error(
      'Set the Cloudflare API URL to https://api.cloudflare.com/client/v4/accounts/YOUR_ACCOUNT_ID/ai/v1/chat/completions using your 32-character Account ID.',
    );
  }
  return match[1];
}

/** Defaults for old files without apiFormat must not silently change protocol. */
export function resolveApiFormat(provider: string, override?: ApiFormat): ApiFormat {
  if (override) return override;
  if (['deepseek', 'kimi', 'fireworks', 'lmstudio', 'llamacpp'].includes(provider)) return 'anthropic';
  return getProvider(provider)?.apiFormat || 'openai';
}
