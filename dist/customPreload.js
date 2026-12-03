"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/** Custom-model UI, appended to the vendor preload. Sandboxed preloads require Electron only. */
const electron_1 = require("electron");
const preset = (id, label, defaultUrl, apiFormat = 'openai', keyRequired = true, pricingUrl, benchmarkUrl, category) => ({ id, label, defaultUrl, apiFormat, keyRequired, pricingUrl, benchmarkUrl, category });
const PROVIDERS = [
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
const storageAPI = {
    getCustomModels: () => electron_1.ipcRenderer.invoke('storage:get-custom-models'),
    saveCustomModel: (model) => electron_1.ipcRenderer.invoke('storage:save-custom-model', model),
    deleteCustomModel: (name) => electron_1.ipcRenderer.invoke('storage:delete-custom-model', name),
    testModelConnection: (model) => electron_1.ipcRenderer.invoke('storage:test-model-connection', model),
    testModelGeneration: (model) => electron_1.ipcRenderer.invoke('storage:test-model-generation', model),
    getPresets: () => electron_1.ipcRenderer.invoke('storage:get-provider-presets'),
    discoverModels: (params) => electron_1.ipcRenderer.invoke('storage:discover-models', params),
    getLiveModelIntel: (forceRefresh = false) => electron_1.ipcRenderer.invoke('storage:get-live-model-intel', forceRefresh),
    openUsageWindow: (url, title) => electron_1.ipcRenderer.invoke('storage:open-usage-window', url, title),
};
window.addEventListener('DOMContentLoaded', () => {
    let modelList = [];
    let renderVersion = 0;
    let searchTerm = '';
    const readLocal = (k) => {
        try {
            return typeof localStorage !== 'undefined' ? localStorage.getItem(k) : null;
        }
        catch {
            return null;
        }
    };
    const writeLocal = (k, v) => {
        try {
            if (typeof localStorage !== 'undefined')
                localStorage.setItem(k, v);
        }
        catch { /* ignore */ }
    };
    const VALID_SORT_MODES = ['name', 'provider', 'intelligence', 'speed', 'latency', 'price'];
    const savedSort = readLocal('agy.pickerSort');
    let sortMode = savedSort && VALID_SORT_MODES.includes(savedSort) ? savedSort : 'name';
    const savedView = readLocal('agy.viewMode');
    let viewMode = savedView === 'hierarchical' ? 'hierarchical' : 'list';
    let statusFilter = 'all';
    let selectedUsageProvider = '';
    let limitsOpen = false;
    let hierarchicalCleanup;
    let liveIntel = { fetchedAt: 0, openRouterById: {}, aaBySlug: {}, usageUrls: {} };
    let liveIntelLoading;
    const refreshLiveIntel = (force = false) => {
        if (!force && liveIntel.fetchedAt && Date.now() - liveIntel.fetchedAt < 3600000)
            return Promise.resolve(liveIntel);
        if (!force && liveIntelLoading)
            return liveIntelLoading;
        liveIntelLoading = storageAPI
            .getLiveModelIntel(force)
            .then((snap) => {
            if (snap && typeof snap === 'object')
                liveIntel = snap;
            liveIntelLoading = undefined;
            return liveIntel;
        })
            .catch(() => {
            liveIntelLoading = undefined;
            return liveIntel;
        });
        return liveIntelLoading;
    };
    const providerShortLabel = (providerId) => {
        const map = {
            openrouter: 'OpenRouter',
            nvidia: 'NVIDIA',
            anthropic: 'Anthropic',
            google: 'Google',
            'google-openai': 'Google',
            openai: 'OpenAI',
            groq: 'Groq',
            cerebras: 'Cerebras',
            together: 'Together',
            fireworks: 'Fireworks',
            deepseek: 'DeepSeek',
            mistral: 'Mistral',
            xai: 'xAI',
            kimi: 'Kimi',
        };
        if (map[providerId])
            return map[providerId];
        const preset = PROVIDERS.find((p) => p.id === providerId);
        return preset ? preset.label.replace(/\s*\(.*\)$/, '').trim() : providerId;
    };
    const stripProviderPrefix = (rawLabel, providerId) => {
        const trimmed = String(rawLabel || '').trim();
        const candidates = [providerId, providerShortLabel(providerId)].filter(Boolean);
        for (const prefix of candidates) {
            const escaped = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const re = new RegExp(`^${escaped}\\s*/\\s*`, 'i');
            if (re.test(trimmed))
                return trimmed.replace(re, '').trim() || trimmed;
        }
        return trimmed;
    };
    const formatPrefixedDisplay = (model) => {
        const providerLabel = String(model.provider || '').trim();
        const displayLabel = String(model.displayName || model.name || '').trim();
        if (!providerLabel)
            return displayLabel;
        const candidates = [providerLabel, providerShortLabel(providerLabel)].filter(Boolean);
        for (const prefix of candidates) {
            const escaped = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            if (new RegExp(`^${escaped}\\s*/`, 'i').test(displayLabel))
                return displayLabel;
        }
        return `${providerLabel}/${displayLabel}`;
    };
    const normalizeIntelKey = (raw) => String(raw || '')
        .toLowerCase()
        .replace(/:free$/i, '')
        .replace(/\s*\((?:free|off|minimal|low|medium|high|xhigh|max|thinking|reasoning|non-reasoning)\)\s*$/gi, '')
        .replace(/^(openrouter|nvidia|anthropic|google|openai|groq|cerebras|together|fireworks|deepseek|mistral|xai)\//i, '')
        .replace(/^[a-z0-9._-]+\//, '')
        .replace(/[^a-z0-9]+/g, '');
    const matchLiveIntel = (model) => {
        const ext = String(model.externalModelName || '');
        const cleanExt = ext.replace(/^models\//, '');
        const orData = liveIntel.openRouterById?.[ext] || liveIntel.openRouterById?.[cleanExt];
        const displayRaw = String(model.displayName || '');
        const displayStripped = stripProviderPrefix(displayRaw, String(model.provider || ''));
        const keys = [
            normalizeIntelKey(cleanExt),
            normalizeIntelKey(displayStripped),
            normalizeIntelKey(displayRaw),
        ].filter(Boolean);
        let aa;
        for (const key of keys) {
            if (liveIntel.aaBySlug?.[key]) {
                aa = liveIntel.aaBySlug[key];
                break;
            }
        }
        return {
            promptPer1M: orData?.promptPer1M,
            completionPer1M: orData?.completionPer1M,
            isFree: orData?.isFree ?? (ext.endsWith(':free') || /\(free\)/i.test(displayRaw)),
            intelligenceIndex: aa?.intelligenceIndex,
            aaBlendedPrice: aa?.aaBlendedPrice,
            outputSpeed: aa?.outputSpeed,
            latency: aa?.latency,
            aaUrl: aa?.aaUrl,
        };
    };
    const fmtUsd = (amount) => {
        if (amount >= 1)
            return String(+amount.toFixed(2));
        if (amount >= 0.01)
            return String(+amount.toFixed(3));
        return String(+amount.toFixed(4));
    };
    const formatIntelBadges = (model) => {
        const info = matchLiveIntel(model);
        const badges = [];
        if (info.isFree)
            badges.push('Free');
        else if (info.promptPer1M !== undefined && info.completionPer1M !== undefined)
            badges.push(`$${fmtUsd(info.promptPer1M)}/$${fmtUsd(info.completionPer1M)}`);
        else if (info.aaBlendedPrice !== undefined)
            badges.push(`~$${fmtUsd(info.aaBlendedPrice)}/M`);
        if (info.intelligenceIndex !== undefined)
            badges.push(`IQ ${info.intelligenceIndex}`);
        if (info.outputSpeed !== undefined)
            badges.push(`${Math.round(info.outputSpeed)} t/s`);
        return badges;
    };
    const formatIntelTooltip = (model) => {
        const info = matchLiveIntel(model);
        const parts = [];
        if (info.isFree)
            parts.push('Price: Free');
        else if (info.promptPer1M !== undefined && info.completionPer1M !== undefined)
            parts.push(`Price: $${fmtUsd(info.promptPer1M)}/M in · $${fmtUsd(info.completionPer1M)}/M out`);
        else if (info.aaBlendedPrice !== undefined)
            parts.push(`Blended price: ~$${fmtUsd(info.aaBlendedPrice)}/M`);
        if (info.intelligenceIndex !== undefined)
            parts.push(`AA Intelligence Index: ${info.intelligenceIndex}`);
        if (info.outputSpeed !== undefined)
            parts.push(`Output speed: ${Math.round(info.outputSpeed)} tok/s`);
        if (info.latency !== undefined)
            parts.push(`TTFT latency: ${info.latency}s`);
        return parts.join(' | ');
    };
    const sortModelsByMode = (list, mode) => {
        return [...list].sort((a, b) => {
            if (mode === 'provider') {
                const p = providerShortLabel(a.provider).localeCompare(providerShortLabel(b.provider));
                if (p !== 0)
                    return p;
            }
            else if (mode === 'intelligence') {
                const ia = matchLiveIntel(a).intelligenceIndex ?? -1;
                const ib = matchLiveIntel(b).intelligenceIndex ?? -1;
                if (ib !== ia)
                    return ib - ia;
            }
            else if (mode === 'speed') {
                const sa = matchLiveIntel(a).outputSpeed ?? -1;
                const sb = matchLiveIntel(b).outputSpeed ?? -1;
                if (sb !== sa)
                    return sb - sa;
            }
            else if (mode === 'latency') {
                const la = matchLiveIntel(a).latency ?? 999999;
                const lb = matchLiveIntel(b).latency ?? 999999;
                if (la !== lb)
                    return la - lb;
            }
            else if (mode === 'price') {
                const ia = matchLiveIntel(a);
                const ib = matchLiveIntel(b);
                const pa = ia.isFree ? 0 : ia.promptPer1M ?? ia.aaBlendedPrice ?? 999999;
                const pb = ib.isFree ? 0 : ib.promptPer1M ?? ib.aaBlendedPrice ?? 999999;
                if (pa !== pb)
                    return pa - pb;
            }
            return (a.displayName || a.name).localeCompare(b.displayName || b.name);
        });
    };
    const openProviderUsageWindow = async (providerId) => {
        await refreshLiveIntel();
        const preset = PROVIDERS.find((p) => p.id === providerId);
        const url = liveIntel.usageUrls?.[providerId] || preset?.pricingUrl;
        if (!url) {
            const target = document.getElementById('agy-main-status');
            if (target)
                setStatus(target, `No usage/quota URL configured for ${providerShortLabel(providerId)}.`, true);
            return;
        }
        try {
            const res = await storageAPI.openUsageWindow(url, `${providerShortLabel(providerId)} — Usage & Quotas`);
            if (res && res.success === false)
                throw new Error(res.error || 'Could not open usage window.');
        }
        catch {
            window.open(url, `agy-usage-${providerId}`, 'width=460,height=640,right=16,bottom=16,scrollbars=yes,resizable=yes');
        }
    };
    let cancelModalOperation;
    const requireSuccess = (result) => {
        if (!result?.success)
            throw new Error(result?.error || 'The operation could not be completed.');
        return result;
    };
    function element(tag, className = '', text = '', attrs) {
        const node = document.createElement(tag);
        node.className = className;
        if (text)
            node.textContent = text;
        if (attrs)
            for (const [key, value] of Object.entries(attrs))
                node.setAttribute(key, value);
        return node;
    }
    function setStatus(target, text, error = false) {
        target.textContent = text;
        target.className = `agy-status${error ? ' agy-error' : ''}`;
    }
    function statusNode() {
        const node = element('div', 'agy-status');
        node.setAttribute('role', 'status');
        node.setAttribute('aria-live', 'polite');
        return node;
    }
    function button(label, action, status, primary = false) {
        const node = element('button', `agy-btn${primary ? ' agy-primary' : ''}`, label);
        node.type = 'button';
        node.addEventListener('click', async () => {
            // Fleet saves read and replace complete model records. Other settings
            // actions must not submit an older record while that transaction is pending.
            if (node.disabled || fleetBusy)
                return;
            node.disabled = true;
            try {
                await action();
            }
            catch (error) {
                const target = status || document.getElementById('agy-main-status');
                if (target)
                    setStatus(target, error instanceof Error ? error.message : String(error), true);
            }
            finally {
                node.disabled = false;
            }
        });
        return node;
    }
    function field(parent, title, id, value = '', type = 'text') {
        const label = element('label', 'agy-field');
        label.htmlFor = id;
        label.append(element('span', '', title));
        const input = element('input');
        input.id = id;
        input.type = type;
        input.value = value;
        input.autocomplete = 'off';
        label.append(input);
        parent.append(label);
        return input;
    }
    function selectField(parent, title, id, options, value) {
        const label = element('label', 'agy-field');
        label.htmlFor = id;
        label.append(element('span', '', title));
        const select = element('select');
        select.id = id;
        for (const [key, caption] of options) {
            const option = element('option', '', caption);
            option.value = key;
            select.append(option);
        }
        select.value = value;
        label.append(select);
        parent.append(label);
        return select;
    }
    function jsonField(parent, title, id, value) {
        const label = element('label', 'agy-field');
        label.htmlFor = id;
        label.append(element('span', '', title));
        const input = element('textarea');
        input.id = id;
        input.rows = 3;
        input.spellcheck = false;
        input.value = value ? JSON.stringify(value, null, 2) : '';
        input.placeholder = '{}';
        label.append(input);
        parent.append(label);
        return input;
    }
    function textAreaField(parent, title, id, value, placeholder) {
        const label = element('label', 'agy-field');
        label.htmlFor = id;
        label.append(element('span', '', title));
        const input = element('textarea');
        input.id = id;
        input.rows = 3;
        input.value = typeof value === 'string' ? value : '';
        input.placeholder = placeholder;
        label.append(input);
        parent.append(label);
        return input;
    }
    function readJson(input, title) {
        if (!input.value.trim())
            return undefined;
        try {
            const value = JSON.parse(input.value);
            if (!value || Array.isArray(value) || typeof value !== 'object')
                throw new Error();
            return value;
        }
        catch {
            throw new Error(`${title} must be a JSON object.`);
        }
    }
    function readNumber(input, title, minimum = 0) {
        if (!input.value.trim())
            return undefined;
        const value = Number(input.value);
        if (!Number.isSafeInteger(value) || value < minimum)
            throw new Error(`${title} must be a whole number of at least ${minimum}.`);
        return value;
    }
    function validUrl(value) {
        let url;
        try {
            url = new URL(value.trim());
        }
        catch {
            throw new Error('Enter a complete http:// or https:// API URL.');
        }
        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password)
            throw new Error('Use an HTTP or HTTPS URL. Enter credentials in the API key field.');
        return value.trim();
    }
    function installStyles() {
        if (document.getElementById('agy-manager-style'))
            return;
        const style = element('style');
        style.id = 'agy-manager-style';
        style.textContent = `
      #agy-custom-models-section,#agy-modal-overlay{font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#e4e4e7;box-sizing:border-box}
      #agy-custom-models-section *,#agy-modal-overlay *{box-sizing:border-box}
      #agy-custom-models-section [hidden],#agy-modal-overlay [hidden]{display:none!important}
      #agy-custom-models-section{margin:24px 0;padding:20px;border:1px solid #303036;border-radius:12px;background:#18181b;min-width:0}
      #agy-custom-models-section h2,#agy-modal-overlay h2{font-size:18px;margin:0;color:#fafafa;font-weight:600}
      #agy-custom-models-section h3{font-size:13px;margin:0;color:#f4f4f5}
      .agy-toolbar,.agy-actions,.agy-group-heading,.agy-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
      .agy-toolbar{justify-content:space-between;margin-bottom:12px}.agy-actions{margin:10px 0}
      .agy-muted{color:#a1a1aa;font-size:12px;overflow-wrap:anywhere}.agy-group{margin-top:16px;border-top:1px solid #303036;padding-top:14px}
      .agy-group-heading{justify-content:space-between}.agy-row{justify-content:space-between;border:1px solid #303036;border-radius:8px;padding:12px;margin-top:8px;background:#202024}
      .agy-row-info{flex:1;min-width:150px;overflow-wrap:anywhere}.agy-row[data-enabled="false"] .agy-row-info{opacity:.55}
      #agy-custom-models-section .agy-btn,#agy-modal-overlay .agy-btn{appearance:none;font:inherit;color:#e4e4e7;background:#27272c;border:1px solid #414149;border-radius:6px;padding:6px 10px;cursor:pointer;white-space:nowrap}
      #agy-custom-models-section .agy-primary,#agy-modal-overlay .agy-primary{background:#e4e4e7;color:#18181b;border-color:#e4e4e7;font-weight:600}
      #agy-custom-models-section .agy-btn:hover,#agy-modal-overlay .agy-btn:hover{filter:brightness(1.12)}
      #agy-custom-models-section .agy-btn:disabled,#agy-modal-overlay .agy-btn:disabled{opacity:.5;cursor:wait}
      #agy-custom-models-section :focus-visible,#agy-modal-overlay :focus-visible{outline:2px solid #a78bfa;outline-offset:3px}
      .agy-status{color:#86efac;font-size:12px;margin-top:8px;white-space:pre-wrap;overflow-wrap:anywhere}.agy-status:empty{display:none}.agy-error{color:#fca5a5}
      .agy-field{display:flex;flex-direction:column;gap:5px;margin-bottom:12px;min-width:0;color:#a1a1aa}
      #agy-custom-models-section input,#agy-modal-overlay input,#agy-modal-overlay select,#agy-modal-overlay textarea{font:inherit;width:100%;background:#25252a;border:1px solid #414149;border-radius:6px;color:#fafafa;padding:8px 10px;min-width:0}
      #agy-modal-overlay textarea{font-family:ui-monospace,monospace;resize:vertical}#agy-modal-overlay input[type=checkbox]{width:auto;accent-color:#a78bfa}
      #agy-modal-overlay{position:fixed;inset:0;z-index:999999;background:#000a;display:flex;align-items:center;justify-content:center;padding:20px}
      #agy-modal-card{width:680px;max-width:100%;max-height:90vh;overflow:auto;background:#18181b;border:1px solid #414149;border-radius:12px;padding:24px;box-shadow:0 24px 80px #0008}
      .agy-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.agy-discovery{max-height:240px;overflow:auto;margin:12px 0}
      .agy-choice{display:flex;gap:10px;align-items:center;padding:7px 0;overflow-wrap:anywhere}.agy-choice span{min-width:0}
      .agy-thinking-pills{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.agy-thinking-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border:1px solid #414149;border-radius:999px;background:#25252a;cursor:pointer;font-size:12px}.agy-thinking-level-row{display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap}
      #agy-modal-overlay details{border:1px solid #303036;border-radius:8px;margin:12px 0;padding:12px}#agy-modal-overlay summary{cursor:pointer;margin-bottom:10px;font-weight:500}
      .agy-fleet{margin:18px 0;border:1px solid #303036;border-radius:10px;padding:14px;min-width:0}.agy-fleet-table{width:100%;border-collapse:separate;border-spacing:0 12px;text-align:left;table-layout:fixed}.agy-fleet-table td{padding:0}.agy-fleet-card{background:#202024;border:1px solid #3f3f46;border-radius:10px;padding:16px;min-width:0}.agy-fleet-card-header{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.agy-fleet-card-header .agy-actions{margin:0}.agy-fleet-label{font-size:14px;font-weight:600;overflow-wrap:anywhere}.agy-fleet-pools{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px;margin-top:14px}.agy-fleet-pool{border:1px solid #303036;border-radius:8px;padding:12px;background:#18181b;min-width:0}.agy-fleet-pool .agy-actions{margin-bottom:0}.agy-fleet-account-state{margin-top:5px}.agy-pool-badge{display:inline-block;padding:2px 6px;border-radius:5px;background:#27272c;color:#a1a1aa;font-size:11px}.agy-pool-preferred,.agy-plan-pro{color:#86efac}.agy-pool-disabled{color:#fca5a5}.agy-fleet-quotas{display:grid;gap:10px;margin:12px 0}.agy-quota-group{display:grid;gap:8px}.agy-quota-group-title{font-size:11px;font-weight:600;color:#d4d4d8}.agy-quota-bucket{min-width:0}.agy-quota-heading{display:flex;justify-content:space-between;gap:8px;font-size:12px;flex-wrap:wrap}.agy-quota-bucket progress{display:block;width:100%;height:7px;margin:5px 0;accent-color:#86efac}.agy-quota-bucket[data-exhausted="true"] progress{accent-color:#f87171}.agy-quota-bucket[data-exhausted="true"] .agy-quota-value{color:#fca5a5}.agy-quota-reset{font-size:11px;color:#a1a1aa}.agy-fleet-fallback{display:flex;align-items:center;gap:8px;font-size:12px}.agy-fleet-fallback input{width:auto!important;accent-color:#86efac}.agy-fleet-details[hidden]{display:none}
      #agy-fleet-target-pool{font:inherit;color:#fafafa;background:#25252a;border:1px solid #414149;border-radius:6px;padding:6px;max-width:240px}#agy-fleet-target-pool option{background:#25252a;color:#fafafa}
      .agy-model-search-box{padding:6px 8px 4px;border-bottom:1px solid rgba(255,255,255,0.06);margin-bottom:4px}.agy-model-search-input{box-sizing:border-box;width:100%;font:inherit;font-size:12px;color:#f4f4f5;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:6px;padding:5px 8px;outline:none}.agy-model-search-input:focus{border-color:rgba(167,139,250,0.6)}.agy-model-no-results{padding:8px;color:#a1a1aa;font-size:12px}
      .agy-picker-controls{display:flex;gap:5px;align-items:center;margin-top:5px;font-size:11px}
      .agy-picker-select{flex:1;min-width:0;font:inherit;font-size:11px;color:#d4d4d8;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.09);border-radius:5px;padding:3px 6px;cursor:pointer}
      .agy-picker-select option{background:#18181b;color:#f4f4f5}
      .agy-picker-btn{font:inherit;font-size:11px;color:#d4d4d8;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.09);border-radius:5px;padding:3px 7px;cursor:pointer;white-space:nowrap;transition:background .12s,color .12s}
      .agy-picker-btn:hover{background:rgba(255,255,255,0.1);color:#fff}
      .agy-picker-icon-btn{font:inherit;font-size:11px;color:#a1a1aa;background:transparent;border:none;border-radius:4px;padding:2px 5px;cursor:pointer;opacity:.7;transition:opacity .12s,background .12s,color .12s}
      .agy-picker-icon-btn:hover{opacity:1;background:rgba(255,255,255,0.1);color:#fff}
      .agy-other-models-item{display:flex;align-items:center;justify-content:space-between;width:100%;margin-top:4px;padding:6px 10px;border:none;border-top:1px solid rgba(255,255,255,0.07);border-radius:6px;background:transparent;color:#e4e4e7;font:inherit;font-size:12px;cursor:pointer;text-align:left;transition:background .12s}
      .agy-other-models-item:hover,.agy-other-models-item[data-active="true"]{background:rgba(255,255,255,0.07)}
      .agy-flyout-panel{position:fixed;z-index:2147483646;min-width:210px;max-width:400px;max-height:min(420px,calc(100vh - 28px));overflow-y:auto;background:rgba(20,20,23,0.97);backdrop-filter:blur(12px);color:#e4e4e7;border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:4px;box-shadow:0 16px 40px rgba(0,0,0,0.65);font:12px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;scrollbar-width:thin;scrollbar-color:#3f3f46 transparent}
      .agy-flyout-panel.agy-thinking-flyout{min-width:128px;max-width:170px}
      .agy-flyout-row{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:6px 9px;border:none;border-radius:6px;background:transparent;color:#e4e4e7;font:inherit;cursor:pointer;text-align:left;transition:background .1s}
      .agy-flyout-row:hover,.agy-flyout-row[data-active="true"]{background:rgba(255,255,255,0.08)}
      .agy-flyout-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#f4f4f5}
      .agy-flyout-count{color:#71717a;font-size:11px;margin-left:4px}
      .agy-flyout-chevron{color:#71717a;font-size:11px;flex-shrink:0}
      .agy-flyout-badges{display:inline-flex;gap:4px;align-items:center;flex-shrink:0;font-variant-numeric:tabular-nums}
      .agy-badge{display:inline-block;padding:1px 5px;border-radius:4px;font-size:10px;line-height:1.35;background:rgba(255,255,255,0.05);color:#a1a1aa;border:1px solid rgba(255,255,255,0.08);white-space:nowrap}
      .agy-badge-free{color:#86efac;border-color:rgba(34,197,94,0.3);background:rgba(20,83,45,0.35)}
      .agy-badge-iq{color:#c4b5fd;border-color:rgba(139,92,246,0.3);background:rgba(76,29,149,0.35)}
      .agy-badge-speed{color:#93c5fd;border-color:rgba(59,130,246,0.3);background:rgba(30,58,138,0.35)}
      #agy-custom-models-section a,#agy-modal-overlay a{color:#93c5fd;text-decoration:underline}
      #agy-custom-models-section a:hover,#agy-modal-overlay a:hover{color:#bfdbfe}
      #agy-models-toolbar .agy-field{margin-bottom:0;flex-direction:row;align-items:center;gap:6px}
      #agy-models-toolbar .agy-field select{width:auto}
      .agy-hierarchical-wrap{position:relative;display:inline-block}
      .agy-limits-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:10px}
      .agy-limits-card{border:1px solid #303036;border-radius:8px;padding:10px;background:#202024;display:grid;gap:6px}
      .agy-limits-saved{font-size:11px;color:#86efac}
      @media(max-width:600px){.agy-grid{grid-template-columns:1fr}#agy-modal-card{padding:16px}.agy-row .agy-actions{width:100%}}
    `;
        document.head.append(style);
    }
    function openModal(title) {
        cancelModalOperation?.();
        cancelModalOperation = undefined;
        document.getElementById('agy-modal-overlay')?.remove();
        const previousFocus = document.activeElement;
        const overlay = element('div');
        overlay.id = 'agy-modal-overlay';
        const card = element('div');
        card.id = 'agy-modal-card';
        card.setAttribute('role', 'dialog');
        card.setAttribute('aria-modal', 'true');
        card.setAttribute('aria-labelledby', 'agy-modal-title');
        const header = element('div', 'agy-toolbar');
        const heading = element('h2', '', title);
        heading.id = 'agy-modal-title';
        const close = () => {
            if (!overlay.isConnected)
                return;
            cancelModalOperation?.();
            cancelModalOperation = undefined;
            overlay.remove();
            if (previousFocus?.isConnected)
                previousFocus.focus({ preventScroll: true });
        };
        header.append(heading, button('Close', close));
        const body = element('div');
        const status = statusNode();
        card.append(header, body, status);
        overlay.append(card);
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay)
                close();
        });
        overlay.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                close();
            }
            if (event.key !== 'Tab')
                return;
            const controls = Array.from(card.querySelectorAll('button:not(:disabled),input:not(:disabled),select,textarea,summary'));
            const first = controls[0], last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last?.focus();
            }
            else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
            }
        });
        document.body.append(overlay);
        header.querySelector('button')?.focus();
        return { body, status, close };
    }
    function createGoogleAccountPanel(parent, initialAccounts, modelName) {
        let accounts = initialAccounts.map((account) => ({ ...account }));
        const locallyEdited = new Set();
        let accountOperationAttempt = 0;
        let accountOperationPending = false;
        const panel = element('details');
        panel.open = true;
        panel.append(element('summary', '', 'Google accounts'));
        panel.append(element('p', 'agy-muted', 'Add up to 50 accounts you own using Antigravity sign-in, your Desktop OAuth client, or a credential file. Save the model to retain changes. Existing secrets stay masked. Prepare account checks the Cloud Code project and may activate the available free tier.'));
        const list = element('div');
        list.id = 'agy-google-accounts-list';
        const editor = element('div');
        const status = statusNode();
        const randomId = () => `account-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
        const addAccount = (account) => {
            if (!account.id || (!account.refreshToken && !account.accessToken))
                throw new Error('An account needs an ID and a refresh token or access token.');
            if (account.refreshToken && !account.clientId)
                throw new Error('An OAuth client ID is required with a refresh token.');
            const index = accounts.findIndex((value) => value.id === account.id);
            if (index < 0) {
                if (accounts.length >= 50)
                    throw new Error('A model can contain at most 50 Google accounts.');
                accounts.push(account);
            }
            else
                accounts[index] = account;
            locallyEdited.add(account.id);
            renderAccounts();
        };
        function editAccount(account) {
            editor.replaceChildren();
            editor.append(element('h3', '', account ? 'Edit account' : 'Add account credentials'));
            const accountGrid = element('div', 'agy-grid');
            const id = field(accountGrid, 'Account ID', 'agy-account-id', account?.id || randomId());
            const label = field(accountGrid, 'Label', 'agy-account-label', account?.label || '');
            const clientId = field(accountGrid, 'Desktop OAuth client ID', 'agy-account-client-id', account?.clientId || '');
            const clientSecret = field(accountGrid, 'OAuth client secret (if required)', 'agy-account-client-secret', account?.clientSecret || '', 'password');
            const refresh = field(accountGrid, 'Refresh token', 'agy-account-refresh-token', account?.refreshToken || '', 'password');
            const access = field(accountGrid, 'Access token (optional with refresh token)', 'agy-account-access-token', account?.accessToken || '', 'password');
            const expires = field(accountGrid, 'Access token expiry (Unix milliseconds)', 'agy-account-expires-at', account?.expiresAt != null ? String(account.expiresAt) : '', 'number');
            const project = field(accountGrid, 'Cloud project (optional)', 'agy-account-project', account?.project || '');
            editor.append(accountGrid);
            const actions = element('div', 'agy-actions');
            actions.append(button('Apply account', () => {
                const accountId = id.value.trim();
                if (account && accountId !== account.id && accounts.some((value) => value.id === accountId))
                    throw new Error('That account ID already exists.');
                const updated = {
                    id: accountId,
                    label: label.value.trim(),
                    clientId: clientId.value.trim(),
                    clientSecret: clientSecret.value.trim(),
                    refreshToken: refresh.value.trim(),
                    accessToken: access.value.trim(),
                    expiresAt: readNumber(expires, 'Token expiry', 1),
                    project: project.value.trim(),
                    authMode: account?.authMode,
                    cloudCodeEndpoint: account?.cloudCodeEndpoint,
                    enabled: account?.enabled !== false,
                };
                // IDs bind masked secrets to their stored record, so changing an existing ID requires fresh credentials.
                if (account &&
                    accountId !== account.id &&
                    [updated.refreshToken, updated.accessToken, updated.clientSecret].some((value) => value?.includes('***')))
                    throw new Error('Keep the account ID unchanged when using masked credentials.');
                addAccount(updated);
                if (account && accountId !== account.id)
                    accounts = accounts.filter((value) => value.id !== account.id);
                editor.replaceChildren();
                renderAccounts();
                setStatus(status, 'Account updated. Save the model to keep these changes.');
            }, status), button('Cancel account edit', () => editor.replaceChildren(), status));
            editor.append(actions);
        }
        function renderAccounts() {
            list.replaceChildren();
            if (!accounts.length)
                list.append(element('p', 'agy-muted', 'No Google accounts configured.'));
            for (const account of accounts) {
                const row = element('div', 'agy-row');
                const info = element('div', 'agy-row-info');
                info.append(element('strong', '', account.label || account.id), element('div', 'agy-muted', `${account.id} · ${account.enabled === false ? 'Disabled' : 'Enabled'}${account.project ? ` · ${account.project}` : ''}`));
                const actions = element('div', 'agy-actions');
                actions.append(button('Edit account', () => editAccount(account), status), button(account.enabled === false ? 'Enable account' : 'Disable account', () => {
                    account.enabled = account.enabled === false;
                    renderAccounts();
                }, status), button('Test account', async () => {
                    setStatus(status, 'Checking account access and quota…');
                    const result = await electron_1.ipcRenderer.invoke('storage:google-test-account', modelName && !locallyEdited.has(account.id)
                        ? { modelName, accountId: account.id }
                        : { account, ...(modelName ? { modelName } : {}) });
                    requireSuccess(result);
                    setStatus(status, result.message ||
                        (result.quota
                            ? `Account verified. Quota: ${JSON.stringify(result.quota)}`
                            : 'Account verified. Generation was not tested.'));
                }, status), button('Prepare account', async () => {
                    if (accountOperationPending)
                        throw new Error('Wait for the current Google account operation or cancel it.');
                    accountOperationPending = true;
                    const attempt = ++accountOperationAttempt;
                    const cancel = () => {
                        accountOperationAttempt++;
                        void electron_1.ipcRenderer.invoke('storage:google-login-cancel').catch(() => { });
                    };
                    cancelModalOperation = cancel;
                    try {
                        setStatus(status, 'Preparing account access and Cloud Code project…');
                        const result = await electron_1.ipcRenderer.invoke('storage:google-account-prepare', {
                            ...(modelName && !locallyEdited.has(account.id)
                                ? { modelName, accountId: account.id }
                                : { account, ...(modelName ? { modelName } : {}) }),
                            allowOnboard: true,
                        });
                        if (!panel.isConnected || accountOperationAttempt !== attempt)
                            return;
                        requireSuccess(result);
                        if (!accounts.some((value) => value.id === account.id))
                            return;
                        if (!result.account || result.account.id !== account.id)
                            throw new Error('Account preparation did not return the selected account.');
                        addAccount({ ...account, ...result.account });
                        setStatus(status, result.message ||
                            'Account prepared. Save the model to retain the project. Generation was not tested.');
                    }
                    finally {
                        accountOperationPending = false;
                        if (cancelModalOperation === cancel)
                            cancelModalOperation = undefined;
                    }
                }, status), button('Remove account', () => {
                    accounts = accounts.filter((value) => value.id !== account.id);
                    locallyEdited.delete(account.id);
                    renderAccounts();
                }, status));
                row.append(info, actions);
                list.append(row);
            }
        }
        const actions = element('div', 'agy-actions');
        actions.append(button('Add account', () => editAccount(), status), button('Pool status', async () => {
            const result = await electron_1.ipcRenderer.invoke('storage:google-pool-status');
            if (result?.success === false)
                requireSuccess(result);
            setStatus(status, JSON.stringify(result, null, 2));
        }, status));
        const login = element('details');
        login.append(element('summary', '', 'Sign in with Google'));
        const loginMode = selectField(login, 'Sign-in method', 'agy-google-login-auth-mode', [
            ['antigravity', 'Antigravity account'],
            ['custom', 'My Desktop OAuth client'],
        ], 'antigravity');
        const loginHelp = element('p', 'agy-muted');
        login.append(loginHelp);
        const loginLabel = field(login, 'Account label', 'agy-google-login-label');
        const loginClient = field(login, 'Desktop OAuth client ID', 'agy-google-login-client-id');
        const loginSecret = field(login, 'OAuth client secret (if required)', 'agy-google-login-client-secret', '', 'password');
        const updateLoginMode = () => {
            const native = loginMode.value === 'antigravity';
            loginClient.closest('label').hidden = native;
            loginSecret.closest('label').hidden = native;
            loginHelp.textContent = native
                ? 'Sign in through your browser using the installed Antigravity app’s OAuth client. This prepares your Cloud Code project and may activate the available free tier. A recognized Antigravity installation is required. Repeat for each account, then save the model. Generation must be tested separately.'
                : 'Enter a Desktop OAuth client from your Google Cloud project. Your project and account must have access to the configured Cloud Code service. Repeat Sign in with Google for each account, then save the model.';
        };
        loginMode.addEventListener('change', updateLoginMode);
        updateLoginMode();
        const loginActions = element('div', 'agy-actions');
        loginActions.append(button('Sign in with Google', async () => {
            const authMode = loginMode.value === 'custom' ? 'custom' : 'antigravity';
            if (authMode === 'custom' && !loginClient.value.trim())
                throw new Error('Enter your Desktop OAuth client ID.');
            if (accountOperationPending)
                throw new Error('Wait for the current Google account operation or cancel it.');
            accountOperationPending = true;
            const attempt = ++accountOperationAttempt;
            const cancel = () => {
                accountOperationAttempt++;
                void electron_1.ipcRenderer.invoke('storage:google-login-cancel').catch(() => { });
            };
            cancelModalOperation = cancel;
            for (const input of [loginMode, loginLabel, loginClient, loginSecret])
                input.disabled = true;
            setStatus(status, authMode === 'antigravity'
                ? 'Complete consent in your browser, then wait for account preparation. Browser login expires after two minutes.'
                : 'Complete consent in your browser. This login expires after two minutes.');
            try {
                const result = await electron_1.ipcRenderer.invoke('storage:google-login', {
                    authMode,
                    ...(authMode === 'custom'
                        ? { clientId: loginClient.value.trim(), clientSecret: loginSecret.value.trim() || undefined }
                        : {}),
                    label: loginLabel.value.trim() || undefined,
                });
                if (!panel.isConnected || accountOperationAttempt !== attempt)
                    return;
                requireSuccess(result);
                if (!result.account)
                    throw new Error('Google login did not return an account.');
                addAccount(result.account);
                loginSecret.value = '';
                setStatus(status, 'Account authorized. Save the model within 10 minutes to retain it; otherwise sign in again. Use Test account to check service access and quota, then Test generation to verify a model response.');
            }
            finally {
                accountOperationPending = false;
                for (const input of [loginMode, loginLabel, loginClient, loginSecret])
                    input.disabled = false;
                if (cancelModalOperation === cancel)
                    cancelModalOperation = undefined;
            }
        }, status), button('Cancel Google login', async () => {
            accountOperationAttempt++;
            requireSuccess(await electron_1.ipcRenderer.invoke('storage:google-login-cancel'));
            cancelModalOperation = undefined;
            setStatus(status, 'Google login cancelled.');
        }, status));
        login.append(loginActions);
        const importer = element('details');
        importer.append(element('summary', '', 'Import account credentials'));
        importer.append(element('p', 'agy-muted', 'Import your own authorized_user JSON, an account object, or an accounts array. Importing does not open a browser or make network requests.'));
        const accountJson = jsonField(importer, 'Account JSON', 'agy-google-account-json', undefined);
        const file = field(importer, 'Credential JSON file', 'agy-google-account-file', '', 'file');
        file.accept = '.json,application/json';
        file.addEventListener('change', async () => {
            try {
                const selected = file.files?.[0];
                if (!selected)
                    return;
                if (selected.size > 512 * 1024)
                    throw new Error('Account files must be smaller than 512 KB.');
                accountJson.value = await selected.text();
            }
            catch (error) {
                setStatus(status, String(error), true);
            }
        });
        importer.append(button('Import accounts', () => {
            let data;
            try {
                data = JSON.parse(accountJson.value);
            }
            catch {
                throw new Error('Account credentials must be valid JSON.');
            }
            const root = data;
            const values = Array.isArray(data) ? data : root?.accounts || root?.googleAccounts || [data];
            if (!Array.isArray(values) || !values.length || values.length + accounts.length > 50)
                throw new Error('Import between 1 and 50 accounts.');
            const incoming = values.map((value) => {
                if (!value || typeof value !== 'object' || Array.isArray(value))
                    throw new Error('Each account must be a JSON object.');
                const entry = value;
                const text = (key, alternate = key) => String(entry[key] || entry[alternate] || '');
                const account = {
                    id: text('id') || randomId(),
                    label: text('label', 'accountEmail') || 'Imported account',
                    refreshToken: text('refreshToken', 'refresh_token'),
                    accessToken: text('accessToken', 'access_token'),
                    clientId: text('clientId', 'client_id'),
                    clientSecret: text('clientSecret', 'client_secret'),
                    project: text('project', 'quota_project_id'),
                    ...(entry.authMode === 'custom' || entry.authMode === 'antigravity' ? { authMode: entry.authMode } : {}),
                    ...(entry.cloudCodeEndpoint ? { cloudCodeEndpoint: text('cloudCodeEndpoint') } : {}),
                    enabled: entry.enabled !== false,
                    ...(entry.expiresAt != null ? { expiresAt: Number(entry.expiresAt) } : {}),
                };
                if (!account.refreshToken && !account.accessToken)
                    throw new Error('An imported account must contain a refresh token or access token.');
                if (account.refreshToken && !account.clientId)
                    throw new Error('An imported refresh token requires its OAuth client ID.');
                return account;
            });
            for (const account of incoming)
                addAccount(account);
            accountJson.value = '';
            file.value = '';
            setStatus(status, `Imported ${incoming.length} accounts. Save the model to encrypt and retain them.`);
        }, status));
        panel.append(list, actions, editor, login, importer, status);
        parent.append(panel);
        renderAccounts();
        return () => accounts.map((account) => ({ ...account }));
    }
    const nonSettingsContent = '#agy-custom-models-section,#agy-modal-overlay,button,nav,[role="tablist"],article,[role="article"],pre,code,' +
        '[data-testid="conversation-view"],[data-testid="autoscroll-viewport"],[role="log"]';
    function isSettingsContent(node) {
        if (node.closest(nonSettingsContent))
            return false;
        for (let ancestor = node; ancestor; ancestor = ancestor.parentElement) {
            if (ancestor.hidden || ancestor.getAttribute('aria-hidden') === 'true')
                return false;
            const style = window.getComputedStyle(ancestor);
            if (style.display === 'none' || style.visibility === 'hidden')
                return false;
        }
        return true;
    }
    function findRefreshButton(root) {
        return (Array.from(root.querySelectorAll('button')).find((node) => !node.closest('#agy-custom-models-section') &&
            isSettingsContent(node.parentElement || node) &&
            (node.textContent?.trim() === 'Refresh' ||
                /refresh quota/i.test(`${node.getAttribute('aria-label') || ''} ${node.title || ''}`))) || null);
    }
    async function modelsChanged() {
        const restore = captureScrollPosition(document.getElementById('agy-custom-models-section') || document.body);
        fleetEpoch++;
        quotaCache.clear();
        customModelsCache.ts = 0;
        await renderCustomModelsList();
        const mount = findSettingsMount();
        if (mount)
            findRefreshButton(mount)?.click();
        restore();
    }
    function uniqueName(base) {
        let name = base, index = 2;
        while (modelList.some((model) => model.name === name))
            name = `${base}-${index++}`;
        return name;
    }
    function captureScrollPosition(node) {
        const positions = new Map();
        for (let parent = node; parent; parent = parent.parentElement)
            positions.set(parent, { top: parent.scrollTop, left: parent.scrollLeft });
        const scrollingElement = document.scrollingElement;
        if (scrollingElement && !positions.has(scrollingElement))
            positions.set(scrollingElement, { top: scrollingElement.scrollTop, left: scrollingElement.scrollLeft });
        return () => {
            for (const [element, position] of positions) {
                if (!element.isConnected)
                    continue;
                element.scrollTop = position.top;
                element.scrollLeft = position.left;
            }
        };
    }
    function openDeleteModelModal(model) {
        const { body, status, close } = openModal('Delete model');
        body.append(element('p', '', `Delete “${model.displayName || model.name}”?`), element('p', 'agy-muted', 'This removes the saved model configuration from this app.'));
        const actions = element('div', 'agy-actions');
        actions.append(button('Cancel', close), button('Delete model', async () => {
            const visibleRows = Array.from(document.querySelectorAll('#agy-custom-models-content [data-model-name]'));
            const deletedIndex = visibleRows.findIndex((row) => row.dataset.modelName === model.name);
            const adjacentNames = [...visibleRows.slice(deletedIndex + 1), ...visibleRows.slice(0, deletedIndex).reverse()]
                .map((row) => row.dataset.modelName);
            setStatus(status, 'Deleting model…');
            requireSuccess(await storageAPI.deleteCustomModel(model.name));
            // The user may have closed this dialog while storage was updating.
            const dialogStillOpen = body.isConnected;
            if (dialogStillOpen)
                close();
            const focusAfterClose = document.activeElement;
            await modelsChanged();
            if (dialogStillOpen && !document.getElementById('agy-modal-overlay') &&
                (document.activeElement === document.body || document.activeElement === focusAfterClose)) {
                const remainingRows = Array.from(document.querySelectorAll('#agy-custom-models-content [data-model-name]'));
                const adjacentRow = adjacentNames.map((name) => remainingRows.find((row) => row.dataset.modelName === name)).find(Boolean);
                const nextFocus = Array.from(adjacentRow?.querySelectorAll('button') || [])
                    .find((button) => button.textContent === 'Delete') || document.getElementById('agy-add-model');
                nextFocus?.focus({ preventScroll: true });
            }
        }, status, true));
        body.append(actions);
    }
    const quotaCache = new Map();
    let fleetEpoch = 0;
    let fleetBusy = false;
    let fleetError = '';
    let fleetCollapsed = false;
    let fleetTargetPool = '';
    try {
        fleetCollapsed = readLocal('agy_google_fleet_collapsed') === 'true';
    }
    catch { }
    let fleetRefreshing = false;
    let fleetTimer;
    function fleetMembers(models) {
        const members = [];
        for (const model of models) {
            if (model.provider !== 'google-cloudcode' || !Array.isArray(model.googleAccounts))
                continue;
            for (const account of model.googleAccounts) {
                if (!account?.id)
                    continue;
                members.push({ account, owner: model });
            }
        }
        return members;
    }
    function fleetAccounts(models) {
        const rows = new Map();
        for (const member of fleetMembers(models)) {
            const { owner, account } = member;
            const email = (account.email || quotaCache.get(quotaKey(owner, account))?.quota?.email)?.trim();
            // Only a known email identifies a shared account. Unknown memberships stay
            // separate, and grouping never replaces the original owner/account used by actions.
            const key = email ? `email:${email.toLowerCase()}` : `member:${owner.name}:${account.id}`;
            const row = rows.get(key);
            if (row)
                row.members.push(member);
            else
                rows.set(key, { identity: email || account.label || account.id, members: [member] });
        }
        return [...rows.values()];
    }
    function quotaKey(model, account) {
        return JSON.stringify([model.name, model.apiUrl, model.externalModelName, account.id, account.email, account.clientId, account.project, account.authMode, account.cloudCodeEndpoint]);
    }
    async function connectFleetAccount(modelName, replaceAccountId) {
        const { body, status, close } = openModal(replaceAccountId ? 'Reconnect Google account' : 'Add Google account');
        body.append(element('p', 'agy-muted', `Complete Google sign-in in your browser. The account is saved to ${modelName}.`));
        cancelModalOperation = () => { void electron_1.ipcRenderer.invoke('storage:google-login-cancel'); };
        setStatus(status, 'Waiting for Google sign-in…');
        try {
            const result = await electron_1.ipcRenderer.invoke('storage:google-login', { authMode: 'antigravity' });
            if (!body.isConnected)
                return;
            requireSuccess(result);
            if (!result.account)
                throw new Error('Google did not return an account.');
            requireSuccess(await electron_1.ipcRenderer.invoke('storage:google-link-account', { modelName, accountId: result.account.id, ...(replaceAccountId ? { replaceAccountId } : {}) }));
            quotaCache.clear();
            cancelModalOperation = undefined;
            close();
            await modelsChanged();
        }
        catch (error) {
            if (body.isConnected)
                setStatus(status, error instanceof Error ? error.message : String(error), true);
        }
    }
    function removeFleetAccount(account, modelName) {
        const { body, status, close } = openModal('Remove Google account');
        body.append(element('p', '', `Remove ${account.email || account.label || account.id} from ${modelName}? This model will be disabled if no enabled account remains. Other model pools and your IDE login are preserved.`));
        body.append(button('Remove account', async () => {
            requireSuccess(await electron_1.ipcRenderer.invoke('storage:google-remove-account', { modelName, accountId: account.id }));
            quotaCache.clear();
            close();
            await modelsChanged();
        }, status), button('Cancel', close));
    }
    async function runFleetAction(action) {
        if (fleetBusy)
            throw new Error('Wait for the current account change to finish.');
        fleetBusy = true;
        fleetError = '';
        renderGoogleFleet();
        const disabledStates = new Map();
        const roots = document.querySelectorAll('#agy-custom-models-section, #agy-modal-overlay');
        for (const root of roots) {
            for (const control of root.querySelectorAll('button,input,select,textarea')) {
                disabledStates.set(control, control.disabled);
                control.disabled = true;
            }
        }
        try {
            await action();
        }
        catch (error) {
            fleetError = error instanceof Error ? error.message : String(error);
            throw error;
        }
        finally {
            // Keep the lock until fresh records replace the old model/group closures.
            // The button helper also guards controls created during an async rerender.
            try {
                await modelsChanged();
            }
            finally {
                fleetBusy = false;
                for (const [control, wasDisabled] of disabledStates) {
                    if (control.isConnected)
                        control.disabled = wasDisabled;
                }
                renderGoogleFleet();
                void refreshFleetQuotas();
            }
        }
    }
    async function updateFleetAccounts(members, update, updateAvailability = false) {
        // Read current records and save each owner once. A card is a display grouping;
        // its members retain their original IDs, credentials, projects and endpoints.
        const current = await storageAPI.getCustomModels();
        for (const owner of current) {
            const selected = new Set(members.filter((m) => m.owner.name === owner.name).map((m) => m.account.id));
            if (!selected.size || !Array.isArray(owner.googleAccounts))
                continue;
            const accounts = owner.googleAccounts;
            const updated = accounts.map((account) => selected.has(account.id) ? update(account) : account);
            const hadEnabled = accounts.some((account) => account.enabled !== false);
            const hasEnabled = updated.some((account) => account.enabled !== false);
            requireSuccess(await storageAPI.saveCustomModel({
                ...owner,
                googleAccounts: updated,
                ...(updateAvailability ? { enabled: hasEnabled ? (hadEnabled ? owner.enabled : true) : false } : {}),
            }));
        }
    }
    function editFleetLabel(identity, members) {
        const { body, status, close } = openModal('Edit account label');
        body.append(element('p', 'agy-muted', `Update the label for ${identity}. Use a model pool's account editor to change its credentials or project.`));
        const label = field(body, 'Account label', 'agy-fleet-account-label', members[0]?.account.label || '');
        body.append(button('Save account label', async () => {
            await runFleetAction(() => updateFleetAccounts(members, (account) => ({ ...account, label: label.value.trim() })));
            close();
        }, status, true), button('Cancel', close));
    }
    function removeFleetMemberships(identity, members) {
        const { body, status, close } = openModal('Remove account from fleet');
        body.append(element('p', '', `Remove ${identity} from ${members.length} assigned model pool${members.length === 1 ? '' : 's'}?`), element('p', 'agy-muted', 'Model definitions and other accounts are preserved. Pools without enabled accounts will be disabled.'));
        body.append(button('Remove from all pools', async () => {
            await runFleetAction(async () => {
                for (const { owner, account } of members) {
                    requireSuccess(await electron_1.ipcRenderer.invoke('storage:google-remove-account', { modelName: owner.name, accountId: account.id }));
                }
            });
            close();
        }, status), button('Cancel', close));
    }
    function relativeQuotaReset(value) {
        const diff = Date.parse(value) - Date.now();
        if (!Number.isFinite(diff))
            return '';
        if (diff <= 0)
            return 'Reset due · refresh quota';
        const minutes = Math.ceil(diff / 60000);
        if (minutes >= 1440)
            return `Resets in ${Math.floor(minutes / 1440)}d ${Math.floor((minutes % 1440) / 60)}h`;
        if (minutes >= 60)
            return `Resets in ${Math.floor(minutes / 60)}h ${minutes % 60}m`;
        return `Resets in ${minutes}m`;
    }
    function renderPoolQuota(quota, cached) {
        if (cached?.quota?.planTier) {
            const tier = cached.quota.planTier;
            quota.append(element('span', `agy-pool-badge${/\bpro\b/i.test(tier) ? ' agy-plan-pro' : ''}`, tier));
        }
        if (cached?.error) {
            quota.append(element('div', 'agy-status agy-error', cached.error));
            return;
        }
        if (!cached) {
            quota.append(element('span', 'agy-muted', 'Loading quota…'));
            return;
        }
        // The flat snapshot contains every parsed bucket, including groups. Never
        // deduplicate across projects, model pools, or distinct model buckets.
        const buckets = cached.quota?.buckets || [];
        if (!buckets.length) {
            quota.append(element('span', 'agy-muted', 'Quota unavailable — Google returned no buckets.'));
            return;
        }
        const groups = new Map();
        for (const bucket of buckets) {
            const title = bucket.groupName || 'Reported quota';
            groups.set(title, [...(groups.get(title) || []), bucket]);
        }
        for (const [title, buckets] of groups) {
            const group = element('div', 'agy-quota-group');
            group.append(element('div', 'agy-quota-group-title', title));
            for (const bucket of buckets) {
                const block = element('div', 'agy-quota-bucket');
                const fraction = bucket.remainingFraction;
                const known = typeof fraction === 'number' && Number.isFinite(fraction);
                block.dataset.exhausted = String(known && fraction <= 0);
                const title = bucket.displayName || { weekly: 'Weekly limit', five_hour: 'Five-hour limit', daily: 'Daily limit' }[bucket.id] || bucket.id;
                const heading = element('div', 'agy-quota-heading');
                heading.append(element('span', 'agy-muted', title), element('span', 'agy-quota-value', known ? `${Math.round(Math.max(0, Math.min(1, fraction)) * 100)}% remaining` : 'Remaining quota unknown'));
                block.append(heading);
                if (known) {
                    const progress = element('progress');
                    progress.max = 1;
                    progress.value = Math.max(0, Math.min(1, fraction));
                    progress.setAttribute('aria-label', `${bucket.groupName || ''} ${title} remaining quota`.trim());
                    block.append(progress);
                }
                if (bucket.resetTime) {
                    const text = relativeQuotaReset(bucket.resetTime);
                    if (text) {
                        const reset = element('div', 'agy-quota-reset', text);
                        reset.title = new Date(bucket.resetTime).toLocaleString();
                        block.append(reset);
                    }
                }
                group.append(block);
            }
            quota.append(group);
        }
    }
    async function refreshFleetQuotas(force = false) {
        if (fleetRefreshing || fleetBusy)
            return;
        const container = document.getElementById('agy-google-account-pool-section');
        if (!container?.isConnected || container.hidden)
            return;
        const members = fleetMembers(modelList).filter(({ owner, account }) => force || Date.now() - (quotaCache.get(quotaKey(owner, account))?.at || 0) >= 120000);
        if (!members.length)
            return;
        const epoch = fleetEpoch;
        fleetRefreshing = true;
        renderGoogleFleet();
        try {
            // A small sequential queue avoids a login or quota request burst on large fleets.
            for (const { account, owner } of members) {
                if (!container.isConnected || fleetEpoch !== epoch || fleetBusy)
                    break;
                const key = quotaKey(owner, account);
                if (!force && Date.now() - (quotaCache.get(key)?.at || 0) < 120000)
                    continue;
                try {
                    const result = await electron_1.ipcRenderer.invoke('storage:google-test-account', { modelName: owner.name, accountId: account.id });
                    requireSuccess(result);
                    if (fleetEpoch === epoch)
                        quotaCache.set(key, { quota: result.quota, at: Date.now() });
                }
                catch (error) {
                    if (fleetEpoch === epoch)
                        quotaCache.set(key, { error: error instanceof Error ? error.message : String(error), at: Date.now() });
                }
            }
        }
        finally {
            fleetRefreshing = false;
            if (container.isConnected)
                renderGoogleFleet();
            if (fleetEpoch !== epoch)
                void refreshFleetQuotas();
        }
    }
    function renderGoogleFleet() {
        const container = document.getElementById('agy-google-account-pool-section');
        if (!container)
            return;
        const restoreScroll = captureScrollPosition(container);
        const rows = fleetAccounts(modelList);
        const hasGoogleModels = modelList.some((model) => model.provider === 'google-cloudcode');
        container.hidden = !hasGoogleModels;
        if (!hasGoogleModels) {
            container.replaceChildren();
            restoreScroll();
            return;
        }
        const keys = new Set(fleetMembers(modelList).map(({ account, owner }) => quotaKey(owner, account)));
        for (const key of quotaCache.keys())
            if (!keys.has(key))
                quotaCache.delete(key);
        const header = element('div', 'agy-toolbar');
        const collapse = button(`${fleetCollapsed ? '▸' : '▾'} Google account fleet · ${rows.length} account${rows.length === 1 ? '' : 's'}`, () => {
            fleetCollapsed = !fleetCollapsed;
            try {
                writeLocal('agy_google_fleet_collapsed', String(fleetCollapsed));
            }
            catch { }
            renderGoogleFleet();
            document.getElementById('agy-fleet-collapse')?.focus({ preventScroll: true });
        });
        collapse.id = 'agy-fleet-collapse';
        collapse.setAttribute('aria-expanded', String(!fleetCollapsed));
        collapse.setAttribute('aria-controls', 'agy-fleet-details');
        header.append(collapse);
        const actions = element('div', 'agy-actions');
        const targetPool = element('select');
        targetPool.id = 'agy-fleet-target-pool';
        targetPool.setAttribute('aria-label', 'Pool for new Google account');
        for (const model of modelList.filter((model) => model.provider === 'google-cloudcode')) {
            const option = element('option', '', model.displayName || model.name);
            option.value = model.name;
            targetPool.append(option);
        }
        if (Array.from(targetPool.options).some((option) => option.value === fleetTargetPool))
            targetPool.value = fleetTargetPool;
        targetPool.onchange = () => { fleetTargetPool = targetPool.value; };
        actions.append(targetPool);
        const add = button('+ Add Account', () => connectFleetAccount(targetPool.value));
        add.id = 'agy-pool-add-account-btn';
        const refresh = button(fleetRefreshing ? 'Refreshing quotas…' : 'Refresh quotas', () => refreshFleetQuotas(true));
        refresh.id = 'agy-fleet-refresh';
        refresh.disabled = fleetRefreshing;
        actions.append(add, refresh);
        header.append(actions);
        const wrap = element('div', 'agy-fleet-details');
        wrap.id = 'agy-fleet-details';
        wrap.hidden = fleetCollapsed;
        const fallback = element('label', 'agy-fleet-fallback');
        const fallbackInput = element('input');
        fallbackInput.type = 'checkbox';
        fallbackInput.id = 'agy-fleet-native-failover';
        const googleModels = modelList.filter((model) => model.provider === 'google-cloudcode');
        const enabledFallbacks = googleModels.filter((model) => model.googlePool?.nativeFailoverEnabled === true).length;
        fallbackInput.checked = enabledFallbacks > 0;
        fallbackInput.indeterminate = enabledFallbacks > 0 && enabledFallbacks < googleModels.length;
        fallback.append(fallbackInput, element('span', '', 'Native Google request fallback'), element('span', 'agy-muted', fallbackInput.indeterminate ? 'Some pools enabled' : fallbackInput.checked ? 'Enabled' : 'Disabled'));
        fallbackInput.addEventListener('change', async () => {
            const enabled = fallbackInput.checked;
            try {
                await runFleetAction(async () => {
                    for (const model of await storageAPI.getCustomModels()) {
                        if (model.provider !== 'google-cloudcode')
                            continue;
                        requireSuccess(await storageAPI.saveCustomModel({
                            ...model, googlePool: { ...(model.googlePool || {}), nativeFailoverEnabled: enabled },
                        }));
                    }
                });
            }
            catch { /* runFleetAction displays the persisted result and error. */ }
        });
        wrap.append(fallback, element('p', 'agy-muted', 'Each model pool keeps its own credentials, project and reported quotas. Preferred accounts are used when eligible; unknown limits are not available credit.'));
        const table = element('table', 'agy-fleet-table');
        table.setAttribute('aria-label', 'Google account fleet');
        const tbody = element('tbody');
        for (const { identity: accountIdentity, members } of rows) {
            const row = element('tr');
            row.dataset.accountIdentity = accountIdentity;
            const cell = element('td');
            const card = element('article', 'agy-fleet-card');
            const cardHeader = element('div', 'agy-fleet-card-header');
            const identity = element('div');
            identity.append(element('div', 'agy-fleet-label', accountIdentity), element('div', 'agy-muted', `${members.length} model pool${members.length === 1 ? '' : 's'}`));
            const labels = [...new Set(members.map(({ account }) => account.label?.trim()).filter((label) => !!label && label !== accountIdentity))];
            if (labels.length)
                identity.append(element('div', 'agy-muted', labels.join(' · ')));
            const activeCount = members.filter(({ account }) => account.enabled !== false).length;
            identity.append(element('span', `agy-fleet-account-state agy-pool-badge${activeCount === 0 ? ' agy-pool-disabled' : ''}`, activeCount === 0 ? 'Disabled' : activeCount === members.length ? 'Enabled' : 'Partially enabled'));
            const accountActions = element('div', 'agy-actions agy-fleet-account-actions');
            accountActions.append(button(activeCount ? 'Disable account' : 'Enable account', async () => {
                await runFleetAction(() => updateFleetAccounts(members, (account) => ({ ...account, enabled: activeCount === 0 }), true));
            }), button('Edit label', () => editFleetLabel(accountIdentity, members)), button('Remove from fleet', () => removeFleetMemberships(accountIdentity, members)));
            cardHeader.append(identity, accountActions);
            card.append(cardHeader);
            const pools = element('div', 'agy-fleet-pools');
            for (const { account, owner } of members) {
                const cached = quotaCache.get(quotaKey(owner, account));
                const pool = element('section', 'agy-fleet-pool');
                pool.setAttribute('role', 'group');
                pool.setAttribute('aria-label', `${owner.displayName || owner.name} account ${account.id}`);
                pool.dataset.modelName = owner.name;
                pool.dataset.accountId = account.id;
                const poolHeading = element('div', 'agy-group-heading');
                const poolIdentity = element('div');
                poolIdentity.append(element('h3', '', owner.displayName || owner.name), element('div', 'agy-muted', [owner.name, `Account: ${account.id}`, account.project ? `Project: ${account.project}` : ''].filter(Boolean).join(' · ')));
                const preferred = owner.googlePool?.preferredAccountId === account.id;
                const enabled = owner.enabled !== false && account.enabled !== false;
                poolHeading.append(poolIdentity, element('span', `agy-pool-badge${preferred ? ' agy-pool-preferred' : ''}`, !enabled ? 'Disabled' : preferred ? 'Preferred' : 'Automatic'));
                pool.append(poolHeading);
                const quota = element('div', 'agy-fleet-quotas');
                renderPoolQuota(quota, cached);
                const rowActions = element('div', 'agy-actions');
                const choose = button(preferred ? 'Automatic' : 'Use preferred', async () => {
                    await runFleetAction(async () => {
                        requireSuccess(await electron_1.ipcRenderer.invoke('storage:google-select-account', { modelName: owner.name, ...(preferred ? {} : { accountId: account.id }) }));
                    });
                });
                choose.disabled = !enabled;
                rowActions.append(choose, account.authMode === 'antigravity' ? button('Reconnect', () => connectFleetAccount(owner.name, account.id)) : button('Edit account', () => openModelModal(owner)), button('Remove', () => removeFleetAccount(account, owner.name)));
                pool.append(quota, rowActions);
                pools.append(pool);
            }
            card.append(pools);
            cell.append(card);
            row.append(cell);
            tbody.append(row);
        }
        table.append(tbody);
        wrap.append(table);
        const status = statusNode();
        setStatus(status, fleetError || (fleetRefreshing ? 'Checking each model pool’s quota…' : ''), !!fleetError);
        container.setAttribute('aria-busy', String(fleetBusy || fleetRefreshing));
        container.replaceChildren(header, status, wrap);
        if (fleetBusy) {
            for (const control of container.querySelectorAll('button,input,select')) {
                if (control !== collapse)
                    control.disabled = true;
            }
        }
        restoreScroll();
    }
    const STANDARD_THINKING_LEVELS = [
        { suffix: 'none', displayName: 'Off' },
        { suffix: 'minimal', displayName: 'Minimal' },
        { suffix: 'low', displayName: 'Low' },
        { suffix: 'medium', displayName: 'Medium' },
        { suffix: 'high', displayName: 'High' },
        { suffix: 'xhigh', displayName: 'XHigh' },
        { suffix: 'max', displayName: 'Max' },
    ];
    function createThinkingLevelsEditor(initialLevels, statusTarget) {
        const container = element('div');
        const title = element('label', '', 'Picker thinking levels (grouped dropdown)');
        const presetRow = element('div', 'agy-actions');
        const pills = element('div', 'agy-thinking-pills');
        const list = element('div', 'agy-thinking-levels-list');
        const checks = new Map();
        const initial = Array.isArray(initialLevels) ? initialLevels : [];
        const customRows = [];
        const checkedStandard = new Set();
        for (const level of initial) {
            const key = String(level?.suffix || '').trim().toLowerCase();
            const standard = STANDARD_THINKING_LEVELS.find((item) => item.suffix === key);
            if (standard && level.displayName === standard.displayName)
                checkedStandard.add(key);
            else if (key && level.displayName)
                customRows.push({ suffix: level.suffix, displayName: level.displayName });
        }
        // Default to all standard levels if none configured
        if (initial.length === 0 && checkedStandard.size === 0) {
            for (const standard of STANDARD_THINKING_LEVELS)
                checkedStandard.add(standard.suffix);
        }
        for (const standard of STANDARD_THINKING_LEVELS) {
            const label = element('label', 'agy-thinking-pill');
            const box = element('input');
            box.type = 'checkbox';
            box.checked = checkedStandard.has(standard.suffix);
            box.dataset.thinkingSuffix = standard.suffix;
            checks.set(standard.suffix, box);
            label.append(box, element('span', '', standard.displayName));
            pills.append(label);
        }
        const setStandard = (suffixes) => {
            const wanted = new Set(suffixes);
            for (const [suffix, box] of checks)
                box.checked = wanted.has(suffix);
        };
        presetRow.append(button('Low / Med / High', () => setStandard(['low', 'medium', 'high']), statusTarget), button('Low / Med / High / XHigh', () => setStandard(['low', 'medium', 'high', 'xhigh']), statusTarget), button('All levels', () => setStandard(STANDARD_THINKING_LEVELS.map((l) => l.suffix)), statusTarget), button('Clear', () => {
            setStandard([]);
            list.replaceChildren();
        }, statusTarget));
        let customRowSeq = 0;
        const appendCustomRow = (suffixValue = '', displayValue = '') => {
            const row = element('div', 'agy-thinking-level-row');
            const index = customRowSeq++;
            const suffix = field(row, 'Suffix', index ? `agy-thinking-suffix-${index}` : 'agy-thinking-suffix', suffixValue, 'text');
            suffix.placeholder = 'e.g., low, medium, high';
            const displayName = field(row, 'Display name', index ? `agy-thinking-display-${index}` : 'agy-thinking-display', displayValue, 'text');
            displayName.placeholder = 'e.g., Low, Medium, High';
            row.append(button('Remove', () => row.remove(), statusTarget));
            list.append(row);
        };
        for (const row of customRows)
            appendCustomRow(row.suffix, row.displayName);
        container.append(title, pills, presetRow, list, button('Add thinking level', () => appendCustomRow(), statusTarget), element('p', 'agy-muted', 'Select 2+ levels to group them under one entry in Antigravity’s model picker with a native effort submenu—without creating duplicate models.'));
        const readLevels = () => {
            const result = [];
            const seen = new Set();
            for (const standard of STANDARD_THINKING_LEVELS) {
                if (checks.get(standard.suffix)?.checked) {
                    seen.add(standard.suffix);
                    result.push({ suffix: standard.suffix, displayName: standard.displayName });
                }
            }
            for (const row of list.querySelectorAll('.agy-thinking-level-row')) {
                const suffixInput = row.querySelector('[id^="agy-thinking-suffix"]');
                const displayInput = row.querySelector('[id^="agy-thinking-display"]');
                const suffix = suffixInput?.value?.trim();
                const displayName = displayInput?.value?.trim();
                if (!suffix || !displayName)
                    continue;
                const key = suffix.toLowerCase();
                const existingIndex = result.findIndex((item) => item.suffix.toLowerCase() === key);
                if (existingIndex >= 0)
                    result[existingIndex] = { suffix, displayName };
                else if (!seen.has(key)) {
                    seen.add(key);
                    result.push({ suffix, displayName });
                }
            }
            return result.length ? result : undefined;
        };
        return { element: container, list, readLevels, setStandard };
    }
    function openThinkingLevelsModal(model) {
        const { body, status, close } = openModal(`Thinking levels · ${model.displayName || model.externalModelName || model.name}`);
        const editor = createThinkingLevelsEditor(model.supportedThinkingLevels?.length
            ? model.supportedThinkingLevels
            : [...STANDARD_THINKING_LEVELS], status);
        body.append(editor.element);
        const actions = element('div', 'agy-actions');
        actions.append(button('Cancel', close, status), button('Save thinking levels', async () => {
            const levels = editor.readLevels();
            requireSuccess(await storageAPI.saveCustomModel({
                ...model,
                supportedThinkingLevels: levels,
            }));
            await modelsChanged();
            close();
        }, status, true));
        body.append(actions);
    }
    function renderHierarchicalMenu(content, groups) {
        hierarchicalCleanup?.();
        hierarchicalCleanup = undefined;
        const providerModels = new Map();
        for (const models of groups.values()) {
            const key = models[0].provider;
            providerModels.set(key, [...(providerModels.get(key) || []), ...models]);
        }
        const sortedProviders = Array.from(providerModels.entries()).sort((a, b) => providerShortLabel(a[0]).localeCompare(providerShortLabel(b[0])));
        const wrap = element('div', 'agy-hierarchical-wrap');
        const totalCount = sortedProviders.reduce((sum, [, models]) => sum + models.length, 0);
        const otherModelsBtn = element('button', 'agy-btn agy-other-models-trigger', `Other Models (${totalCount}) ▼`);
        otherModelsBtn.type = 'button';
        const providerMenu = element('div', 'agy-provider-menu');
        providerMenu.style.display = 'none';
        providerMenu.style.position = 'absolute';
        providerMenu.style.top = '100%';
        providerMenu.style.left = '0';
        providerMenu.style.minWidth = '220px';
        providerMenu.style.background = 'var(--bg-secondary, #1e1e1e)';
        providerMenu.style.border = '1px solid var(--border-color, #333)';
        providerMenu.style.borderRadius = '6px';
        providerMenu.style.boxShadow = '0 8px 24px rgba(0,0,0,0.45)';
        providerMenu.style.zIndex = '1000';
        providerMenu.style.padding = '4px';
        let hoverTimeout = null;
        let activeProviderBtn = null;
        let activeModelMenu = null;
        const clearHoverTimeout = () => {
            if (hoverTimeout) {
                clearTimeout(hoverTimeout);
                hoverTimeout = null;
            }
        };
        const hideAll = () => {
            clearHoverTimeout();
            providerMenu.style.display = 'none';
            if (activeModelMenu) {
                activeModelMenu.style.display = 'none';
                activeModelMenu = null;
            }
            if (activeProviderBtn) {
                activeProviderBtn.style.background = 'transparent';
                activeProviderBtn = null;
            }
        };
        const showProviderMenu = () => {
            clearHoverTimeout();
            providerMenu.style.display = 'block';
        };
        const scheduleHide = () => {
            clearHoverTimeout();
            hoverTimeout = setTimeout(() => {
                const hovered = otherModelsBtn.matches(':hover') ||
                    providerMenu.matches(':hover') ||
                    Boolean(activeModelMenu?.matches(':hover'));
                if (!hovered)
                    hideAll();
            }, 150);
        };
        const activateProvider = (providerBtn, modelMenu) => {
            clearHoverTimeout();
            providerMenu.style.display = 'block';
            if (activeModelMenu && activeModelMenu !== modelMenu)
                activeModelMenu.style.display = 'none';
            if (activeProviderBtn && activeProviderBtn !== providerBtn)
                activeProviderBtn.style.background = 'transparent';
            modelMenu.style.display = 'block';
            providerBtn.style.background = 'var(--bg-tertiary, #2a2a2a)';
            activeProviderBtn = providerBtn;
            activeModelMenu = modelMenu;
        };
        for (const [providerName, models] of sortedProviders) {
            const providerBtn = element('button', 'agy-provider-btn', `${providerShortLabel(providerName)} (${models.length}) ▶`);
            providerBtn.type = 'button';
            providerBtn.style.display = 'block';
            providerBtn.style.width = '100%';
            providerBtn.style.padding = '8px 12px';
            providerBtn.style.textAlign = 'left';
            providerBtn.style.background = 'transparent';
            providerBtn.style.border = 'none';
            providerBtn.style.color = 'var(--text-primary, #fff)';
            providerBtn.style.cursor = 'pointer';
            providerBtn.style.borderRadius = '4px';
            providerBtn.style.fontSize = '13px';
            const modelMenu = element('div', 'agy-model-submenu');
            modelMenu.style.display = 'none';
            modelMenu.style.position = 'absolute';
            modelMenu.style.top = '0';
            modelMenu.style.left = '100%';
            modelMenu.style.minWidth = '280px';
            modelMenu.style.maxHeight = '400px';
            modelMenu.style.overflowY = 'auto';
            modelMenu.style.background = 'var(--bg-secondary, #1e1e1e)';
            modelMenu.style.border = '1px solid var(--border-color, #333)';
            modelMenu.style.borderRadius = '6px';
            modelMenu.style.padding = '4px';
            modelMenu.style.boxShadow = '0 8px 24px rgba(0,0,0,0.45)';
            providerMenu.appendChild(modelMenu);
            for (const model of sortModelsByMode(models, sortMode)) {
                const modelBtn = element('button', 'agy-flyout-row agy-model-btn');
                modelBtn.type = 'button';
                modelBtn.style.color = model.enabled === false ? 'var(--text-muted, #888)' : 'var(--text-primary, #fff)';
                const cleanLabel = stripProviderPrefix(model.displayName || model.name, model.provider);
                const nameSpan = element('span', 'agy-flyout-name', cleanLabel);
                const badgesSpan = element('span', 'agy-flyout-badges');
                for (const b of formatIntelBadges(model)) {
                    const cls = b === 'Free'
                        ? 'agy-badge agy-badge-free'
                        : b.startsWith('IQ ')
                            ? 'agy-badge agy-badge-iq'
                            : b.endsWith('t/s')
                                ? 'agy-badge agy-badge-speed'
                                : 'agy-badge';
                    badgesSpan.append(element('span', cls, b));
                }
                modelBtn.append(nameSpan, badgesSpan);
                const tooltip = formatIntelTooltip(model);
                modelBtn.title = tooltip ? `${model.externalModelName} — ${tooltip}` : model.externalModelName;
                modelBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    void openModelModal(model, 'edit');
                    hideAll();
                });
                modelMenu.appendChild(modelBtn);
            }
            providerBtn.addEventListener('mouseenter', () => activateProvider(providerBtn, modelMenu));
            providerBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (activeModelMenu === modelMenu) {
                    modelMenu.style.display = 'none';
                    activeModelMenu = null;
                }
                else {
                    activateProvider(providerBtn, modelMenu);
                }
            });
            providerBtn.addEventListener('mouseleave', scheduleHide);
            modelMenu.addEventListener('mouseenter', clearHoverTimeout);
            modelMenu.addEventListener('mouseleave', scheduleHide);
            providerMenu.appendChild(providerBtn);
        }
        otherModelsBtn.addEventListener('mouseenter', showProviderMenu);
        otherModelsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (providerMenu.style.display === 'block')
                hideAll();
            else
                showProviderMenu();
        });
        otherModelsBtn.addEventListener('mouseleave', scheduleHide);
        providerMenu.addEventListener('mouseenter', showProviderMenu);
        providerMenu.addEventListener('mouseleave', scheduleHide);
        const onOutsideClick = (e) => {
            if (!wrap.isConnected) {
                document.removeEventListener('click', onOutsideClick);
                return;
            }
            if (!wrap.contains(e.target))
                hideAll();
        };
        document.addEventListener('click', onOutsideClick);
        hierarchicalCleanup = () => {
            clearHoverTimeout();
            document.removeEventListener('click', onOutsideClick);
        };
        wrap.append(otherModelsBtn, providerMenu);
        content.appendChild(wrap);
    }
    async function renderCustomModelsList() {
        const target = document.getElementById('agy-custom-models-content');
        if (!target)
            return;
        const version = ++renderVersion;
        try {
            const hadIntel = liveIntel.fetchedAt > 0;
            const models = await storageAPI.getCustomModels();
            if (version !== renderVersion || !target.isConnected)
                return;
            if (!hadIntel) {
                void refreshLiveIntel().then((snap) => {
                    if ((Object.keys(snap.openRouterById || {}).length > 0 || Object.keys(snap.aaBySlug || {}).length > 0) &&
                        version === renderVersion &&
                        target.isConnected) {
                        void renderCustomModelsList();
                    }
                });
            }
            const restoreScroll = captureScrollPosition(target);
            modelList = models;
            renderGoogleFleet();
            void refreshFleetQuotas();
            const content = document.createDocumentFragment();
            // Toolbar with sort, status filter, live intel refresh, usage corner window, and view toggle
            const toolbar = element('div', 'agy-toolbar');
            const sortSelect = selectField(toolbar, 'Sort by', 'agy-sort-models', [
                ['name', 'Name (A–Z)'],
                ['provider', 'Provider'],
                ['intelligence', 'Artificial Analysis Intelligence Index'],
                ['speed', 'Artificial Analysis Speed (tok/s)'],
                ['price', 'Price (Low–High)'],
            ], sortMode);
            sortSelect.style.maxWidth = '260px';
            sortSelect.addEventListener('change', () => {
                const nextSort = sortSelect.value;
                sortMode = VALID_SORT_MODES.includes(nextSort) ? nextSort : 'name';
                writeLocal('agy.pickerSort', sortMode);
                void renderCustomModelsList();
            });
            const statusSelect = element('select', 'agy-picker-select');
            statusSelect.id = 'agy-filter-status';
            statusSelect.style.maxWidth = '130px';
            statusSelect.setAttribute('aria-label', 'Filter models by status');
            for (const [val, lbl] of [
                ['all', 'All models'],
                ['enabled', 'Enabled only'],
                ['disabled', 'Disabled only'],
            ]) {
                const opt = element('option', '', lbl);
                opt.value = val;
                if (val === statusFilter)
                    opt.selected = true;
                statusSelect.append(opt);
            }
            statusSelect.addEventListener('change', () => {
                statusFilter = statusSelect.value || 'all';
                void renderCustomModelsList();
            });
            const activeProviders = Array.from(new Set(models.map((m) => m.provider))).sort((a, b) => providerShortLabel(a).localeCompare(providerShortLabel(b)));
            const usageOptions = activeProviders.length ? activeProviders : ['openrouter', 'nvidia', 'anthropic', 'openai', 'google'];
            const usageProviderSelect = element('select', 'agy-picker-select');
            usageProviderSelect.style.maxWidth = '160px';
            usageProviderSelect.setAttribute('aria-label', 'Provider for usage window');
            for (const pid of usageOptions) {
                const opt = element('option', '', providerShortLabel(pid));
                opt.value = pid;
                usageProviderSelect.append(opt);
            }
            if (selectedUsageProvider && usageOptions.includes(selectedUsageProvider)) {
                usageProviderSelect.value = selectedUsageProvider;
            }
            else {
                selectedUsageProvider = usageOptions[0] || 'openrouter';
            }
            usageProviderSelect.addEventListener('change', () => {
                selectedUsageProvider = usageProviderSelect.value;
            });
            const usageBtn = button('Usage Window ↗', () => {
                void openProviderUsageWindow(usageProviderSelect.value || 'openrouter');
            });
            usageBtn.title = 'Open selected provider usage/quota page in a small corner browser window';
            const refreshIntelBtn = button('Refresh Intel', async () => {
                await refreshLiveIntel(true);
                await renderCustomModelsList();
            });
            refreshIntelBtn.title = liveIntel.fetchedAt
                ? `Refresh OpenRouter pricing & Artificial Analysis benchmarks (last updated ${new Date(liveIntel.fetchedAt).toLocaleTimeString()})`
                : 'Fetch live OpenRouter pricing & Artificial Analysis benchmarks';
            // View mode toggle
            const viewToggle = button(viewMode === 'list' ? 'Hierarchical' : 'List', () => {
                viewMode = viewMode === 'list' ? 'hierarchical' : 'list';
                writeLocal('agy.viewMode', viewMode);
                void renderCustomModelsList();
            });
            viewToggle.title = 'Toggle between flat list and hierarchical provider menu';
            toolbar.append(statusSelect, usageProviderSelect, usageBtn, refreshIntelBtn, viewToggle);
            let toolbarHost = document.getElementById('agy-models-toolbar');
            if (!toolbarHost) {
                toolbarHost = element('div');
                toolbarHost.id = 'agy-models-toolbar';
                target.insertAdjacentElement('beforebegin', toolbarHost);
            }
            const toolbarFrag = document.createDocumentFragment();
            toolbarFrag.append(toolbar);
            // Usage limit setups per provider
            const limitsDetails = element('details');
            limitsDetails.open = limitsOpen;
            limitsDetails.addEventListener('toggle', () => {
                limitsOpen = limitsDetails.open;
            });
            limitsDetails.append(element('summary', '', 'Usage & Quota Limit Setups (per provider)'));
            const limitsGrid = element('div', 'agy-limits-grid');
            let savedLimits = {};
            try {
                savedLimits = JSON.parse(readLocal('agy.usageLimits') || '{}');
            }
            catch {
                savedLimits = {};
            }
            for (const pid of activeProviders) {
                const card = element('div', 'agy-limits-card');
                const head = element('div', 'agy-group-heading');
                head.append(element('strong', '', providerShortLabel(pid)), button('Open Usage ↗', () => void openProviderUsageWindow(pid)));
                const cur = savedLimits[pid] || {};
                const reqInput = element('input');
                reqInput.type = 'number';
                reqInput.min = '0';
                reqInput.placeholder = 'Daily req limit (e.g. 50)';
                reqInput.value = cur.dailyRequests !== undefined ? String(cur.dailyRequests) : '';
                const budgetInput = element('input');
                budgetInput.type = 'number';
                budgetInput.min = '0';
                budgetInput.step = '0.5';
                budgetInput.placeholder = 'Monthly $ cap (e.g. 10)';
                budgetInput.value = cur.monthlyBudgetUsd !== undefined ? String(cur.monthlyBudgetUsd) : '';
                const savedHint = element('div', 'agy-limits-saved');
                const parseNonNegative = (raw) => {
                    const trimmed = raw.trim();
                    if (!trimmed)
                        return undefined;
                    const n = Number(trimmed);
                    return Number.isFinite(n) && n >= 0 ? n : undefined;
                };
                const saveLimits = () => {
                    const dailyRequests = parseNonNegative(reqInput.value);
                    const monthlyBudgetUsd = parseNonNegative(budgetInput.value);
                    if (dailyRequests === undefined && monthlyBudgetUsd === undefined) {
                        delete savedLimits[pid];
                    }
                    else {
                        savedLimits[pid] = { dailyRequests, monthlyBudgetUsd };
                    }
                    writeLocal('agy.usageLimits', JSON.stringify(savedLimits));
                    savedHint.textContent = 'Saved';
                };
                reqInput.addEventListener('change', saveLimits);
                budgetInput.addEventListener('change', saveLimits);
                card.append(head, element('div', 'agy-muted', 'Daily requests / Monthly budget ($)'), reqInput, budgetInput, savedHint);
                limitsGrid.append(card);
            }
            if (activeProviders.length) {
                limitsDetails.append(limitsGrid);
                toolbarFrag.append(limitsDetails);
            }
            toolbarHost.replaceChildren(toolbarFrag);
            const groups = new Map();
            for (const model of models) {
                if (statusFilter === 'enabled' && model.enabled === false)
                    continue;
                if (statusFilter === 'disabled' && model.enabled !== false)
                    continue;
                if (searchTerm &&
                    !`${model.displayName} ${model.name} ${model.externalModelName} ${model.provider} ${providerShortLabel(model.provider)}`
                        .toLowerCase()
                        .includes(searchTerm))
                    continue;
                const key = `${model.provider}\n${model.apiUrl}`;
                groups.set(key, [...(groups.get(key) || []), model]);
            }
            if (!groups.size) {
                hierarchicalCleanup?.();
                hierarchicalCleanup = undefined;
                content.append(element('p', 'agy-muted', models.length
                    ? 'No models match this search.'
                    : 'Add a provider model, discover a local server, or import a configuration to get started.'));
            }
            // Sort models within each group based on sortMode
            const sortedGroupEntries = Array.from(groups.entries()).map(([key, groupModels]) => [key, sortModelsByMode(groupModels, sortMode)]);
            if (sortMode === 'provider') {
                sortedGroupEntries.sort((a, b) => {
                    const pa = providerShortLabel(a[1][0].provider);
                    const pb = providerShortLabel(b[1][0].provider);
                    return pa.localeCompare(pb) || a[1][0].apiUrl.localeCompare(b[1][0].apiUrl);
                });
            }
            const orderedGroups = new Map(sortedGroupEntries);
            // Hierarchical view: "Other Models" menu with provider -> model hover
            if (viewMode === 'hierarchical' && orderedGroups.size > 0) {
                renderHierarchicalMenu(content, orderedGroups);
            }
            else if (orderedGroups.size > 0) {
                hierarchicalCleanup?.();
                hierarchicalCleanup = undefined;
                // List view (original grouped rendering)
                for (const models of orderedGroups.values()) {
                    const first = models[0];
                    const group = element('section', 'agy-group');
                    const header = element('div', 'agy-group-heading');
                    const heading = element('div');
                    heading.append(element('h3', '', `${first.provider} · ${models.filter((model) => model.enabled !== false).length}/${models.length} enabled`), element('div', 'agy-muted', first.apiUrl));
                    const groupStatus = statusNode();
                    const actions = element('div', 'agy-actions');
                    actions.append(button('Discover models', () => openModelModal(first, 'discover'), groupStatus));
                    const allEnabled = models.every((model) => model.enabled !== false);
                    actions.append(button(allEnabled ? 'Disable group' : 'Enable group', async () => {
                        try {
                            for (const model of models)
                                requireSuccess(await storageAPI.saveCustomModel({ ...model, enabled: !allEnabled }));
                        }
                        finally {
                            await modelsChanged();
                        }
                    }, groupStatus));
                    header.append(heading, actions);
                    group.append(header, groupStatus);
                    for (const model of models) {
                        const row = element('div', 'agy-row');
                        row.dataset.modelName = model.name;
                        row.dataset.enabled = String(model.enabled !== false);
                        const info = element('div', 'agy-row-info');
                        // Show provider prefix in display name for clarity without double-prefixing
                        const prefixedDisplay = formatPrefixedDisplay(model);
                        info.append(element('strong', '', prefixedDisplay), element('div', 'agy-muted', model.externalModelName));
                        const intelBadges = formatIntelBadges(model);
                        if (intelBadges.length) {
                            const badgeRow = element('div', 'agy-flyout-badges');
                            badgeRow.style.marginTop = '4px';
                            const tooltip = formatIntelTooltip(model);
                            if (tooltip)
                                badgeRow.title = tooltip;
                            for (const b of intelBadges) {
                                const cls = b === 'Free' ? 'agy-badge agy-badge-free' : b.startsWith('IQ ') ? 'agy-badge agy-badge-iq' : b.endsWith('t/s') ? 'agy-badge agy-badge-speed' : 'agy-badge';
                                badgeRow.append(element('span', cls, b));
                            }
                            info.append(badgeRow);
                        }
                        if (model.supportedThinkingLevels?.length) {
                            info.append(element('div', 'agy-muted', `Picker thinking levels: ${model.supportedThinkingLevels.map((l) => l.displayName).join(' · ')}`));
                        }
                        if (model.nativePickerAvailable === false)
                            info.append(element('div', 'agy-muted', typeof model.nativePickerError === 'string' ? model.nativePickerError :
                                'Not currently available in the native model picker. Direct API access remains available.'));
                        const rowStatus = statusNode();
                        info.append(rowStatus);
                        const actions = element('div', 'agy-actions');
                        actions.append(button(model.enabled === false ? 'Enable' : 'Disable', async () => {
                            requireSuccess(await storageAPI.saveCustomModel({ ...model, enabled: model.enabled === false }));
                            await modelsChanged();
                        }, rowStatus), button('Test', async () => {
                            setStatus(rowStatus, 'Testing…');
                            const result = requireSuccess(await storageAPI.testModelConnection(model));
                            setStatus(rowStatus, result.message || 'Connection successful.');
                        }, rowStatus), button('Test generation', () => openGenerationTest(model), rowStatus), button('Edit', () => openModelModal(model, 'edit'), rowStatus), button('Duplicate', () => openModelModal(model, 'duplicate'), rowStatus), ...(model.supportsThinking === false
                            ? []
                            : [button('Thinking levels', () => openThinkingLevelsModal(model), rowStatus)]), button('Delete', () => openDeleteModelModal(model), rowStatus));
                        row.append(info, actions);
                        group.append(row);
                    }
                    content.append(group);
                }
            }
            target.replaceChildren(content);
            restoreScroll();
        }
        catch (error) {
            setStatus(target, error instanceof Error ? error.message : 'Could not load custom models.', true);
        }
    }
    async function openModelModal(existing, mode = 'edit') {
        const { body, status, close } = openModal(mode === 'duplicate'
            ? 'Duplicate model'
            : mode === 'discover'
                ? 'Discover provider models'
                : existing
                    ? 'Edit model'
                    : 'Add custom model');
        try {
            const presets = await storageAPI.getPresets();
            if (!body.isConnected)
                return;
            const providers = [...presets];
            if (existing && !providers.some((preset) => preset.id === existing.provider))
                providers.push({
                    id: existing.provider,
                    label: existing.provider,
                    defaultUrl: existing.apiUrl,
                    apiFormat: (existing.apiFormat || 'openai'),
                    keyRequired: false,
                });
            // Sort providers alphabetically by label
            providers.sort((a, b) => a.label.localeCompare(b.label));
            if (!providers.length)
                throw new Error('Provider presets are unavailable. Close this dialog and try again.');
            const provider = selectField(body, 'Provider', 'agy-provider', providers.map((preset) => [preset.id, preset.label]), existing?.provider || providers[0].id);
            const preset = () => providers.find((value) => value.id === provider.value) || providers[0];
            const apiUrl = field(body, 'API URL', 'agy-api-url', existing?.apiUrl || preset().defaultUrl, 'url');
            // Provider info: pricing & benchmarks links
            const providerInfo = element('div', 'agy-muted');
            const updateProviderInfo = () => {
                const p = preset();
                const links = [];
                if (p.pricingUrl)
                    links.push(element('a', '', 'Pricing', { href: p.pricingUrl, target: '_blank', rel: 'noopener' }));
                if (p.benchmarkUrl)
                    links.push(element('a', '', 'Benchmarks (Artificial Analysis)', { href: p.benchmarkUrl, target: '_blank', rel: 'noopener' }));
                if (liveIntel.usageUrls?.[p.id] || p.pricingUrl) {
                    const uLink = element('button', 'agy-picker-btn', 'Usage & Quotas ↗');
                    uLink.type = 'button';
                    uLink.addEventListener('click', () => void openProviderUsageWindow(p.id));
                    links.push(uLink);
                }
                if (p.category)
                    links.unshift(element('span', '', `Category: ${p.category}`));
                providerInfo.replaceChildren(...links.flatMap((link, i) => (i ? [element('span', '', ' · '), link] : [link])));
            };
            providerInfo.id = 'agy-provider-info';
            providerInfo.style.marginBottom = '8px';
            providerInfo.style.fontSize = '12px';
            updateProviderInfo();
            provider.addEventListener('change', updateProviderInfo);
            body.append(providerInfo);
            const workersHint = element('p', 'agy-muted', 'Cloudflare: replace ACCOUNT_ID in the API URL with your 32-character Account ID. Use the Workers AI API token template, or keep your existing authentication headers. Model discovery verifies catalog access; generation is not tested.');
            body.append(workersHint);
            function workersConnection() {
                if (provider.value === 'workers-ai')
                    return true;
                try {
                    const url = new URL(apiUrl.value);
                    return url.origin === 'https://api.cloudflare.com' && /^\/client\/v4\/accounts\//.test(url.pathname);
                }
                catch {
                    return false;
                }
            }
            const updateWorkersHint = () => {
                workersHint.hidden = !workersConnection();
            };
            apiUrl.addEventListener('input', updateWorkersHint);
            updateWorkersHint();
            const apiKey = field(body, 'API key', 'agy-api-key', existing?.apiKey === 'none' ? '' : existing?.apiKey || '', 'password');
            apiKey.placeholder = preset().keyRequired ? 'Enter provider API key' : 'Optional for local servers';
            const opencodeAuth = selectField(body, 'OpenCode authentication', 'agy-opencode-auth', [['auth', 'API key'], ['noAuth', 'Keyless request']], existing?.apiKey && existing.apiKey !== 'none' ? 'auth' : 'noAuth');
            const opencodeHint = element('p', 'agy-muted', 'OpenCode may restrict keyless free models to its own app. If the service rejects this client, add an API key or choose another model/provider.');
            body.append(opencodeHint);
            const isOpencode = () => ['opencode', 'zen'].includes(provider.value) || (() => {
                try {
                    const url = new URL(apiUrl.value);
                    return url.origin === 'https://opencode.ai' && !/\/(?:zen|inference)\/go\//.test(url.pathname);
                }
                catch {
                    return false;
                }
            })();
            const keylessOpencode = () => isOpencode() && opencodeAuth.value === 'noAuth';
            const updateOpencodeAuth = () => {
                opencodeAuth.closest('label').hidden = !isOpencode();
                opencodeHint.hidden = !isOpencode();
                apiKey.closest('label').hidden = provider.value === 'google-cloudcode' || keylessOpencode();
            };
            opencodeAuth.addEventListener('change', updateOpencodeAuth);
            apiUrl.addEventListener('input', updateOpencodeAuth);
            updateOpencodeAuth();
            const apiFormat = selectField(body, 'API format', 'agy-api-format', [
                ['openai', 'OpenAI compatible'],
                ['anthropic', 'Anthropic Messages'],
                ['google', 'Google Gemini'],
            ], existing?.apiFormat || preset().apiFormat);
            const grid = element('div', 'agy-grid');
            const modelId = field(grid, 'Provider model ID', 'agy-model-id', mode === 'discover' ? '' : existing?.externalModelName || '');
            const displayName = field(grid, 'Display name', 'agy-display-name', mode === 'duplicate'
                ? `${existing?.displayName || existing?.externalModelName || ''} copy`
                : mode === 'discover'
                    ? ''
                    : existing?.displayName || '');
            body.append(grid);
            const name = field(body, 'Configuration name (unique)', 'agy-model-name', mode === 'duplicate' ? uniqueName(`${existing?.name}-copy`) : mode === 'discover' ? '' : existing?.name || '');
            name.placeholder = 'Generated from provider and model ID when left blank';
            const description = field(body, 'Description', 'agy-description', String(existing?.description || ''));
            const googleConfig = element('div');
            googleConfig.id = 'agy-google-account-config';
            const googleProject = field(googleConfig, 'Default Cloud Code project (optional)', 'agy-google-project', String(existing?.googleProject || ''));
            const initialPool = existing?.googlePool;
            const poolGrid = element('div', 'agy-grid');
            const poolStrategy = selectField(poolGrid, 'Account selection', 'agy-google-pool-strategy', [
                ['round-robin', 'Round robin'],
                ['least-loaded', 'Least loaded'],
                ['quota', 'Remaining quota'],
                ['adaptive', 'Adaptive health and load'],
            ], initialPool?.strategy || 'least-loaded');
            const poolConcurrency = field(poolGrid, 'Maximum requests per account', 'agy-google-pool-concurrency', String(initialPool?.maxConcurrency || 2), 'number');
            const poolCooldown = field(poolGrid, 'Account cooldown (milliseconds)', 'agy-google-pool-cooldown', String(initialPool?.cooldownMs || 60000), 'number');
            const nativeFailover = selectField(poolGrid, 'Native Google request fallback', 'agy-google-native-failover', [['false', 'Off'], ['true', 'Use this pool for matching native models']], String(initialPool?.nativeFailoverEnabled === true));
            googleConfig.append(poolGrid);
            googleConfig.append(element('p', 'agy-muted', 'Optional fallback uses this saved Google account pool only when a native request for the exact provider model fails. It does not change your signed-in IDE account.'));
            const readAccounts = createGoogleAccountPanel(googleConfig, Array.isArray(existing?.googleAccounts) ? existing.googleAccounts : [], existing?.name);
            const updateGoogleVisibility = () => {
                const isGoogle = provider.value === 'google-cloudcode';
                googleConfig.hidden = !isGoogle;
                updateOpencodeAuth();
                apiFormat.closest('label').hidden = isGoogle;
            };
            updateGoogleVisibility();
            body.append(googleConfig);
            const advanced = element('details');
            advanced.append(element('summary', '', 'Advanced settings'));
            const advancedGrid = element('div', 'agy-grid');
            const effort = selectField(advancedGrid, 'Reasoning effort', 'agy-reasoning-effort', ['', 'none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'].map((value) => [
                value,
                value || 'Provider default',
            ]), String(existing?.reasoningEffort || ''));
            const thinking = field(advancedGrid, 'Thinking budget (tokens)', 'agy-thinking-budget', existing?.thinkingBudget != null ? String(existing.thinkingBudget) : '', 'number');
            const compactionEffort = selectField(advancedGrid, 'Compaction reasoning effort', 'agy-compaction-effort', ['', 'none', 'minimal', 'low', 'medium', 'high', 'xhigh'].map((value) => [
                value,
                value || 'Use normal model settings',
            ]), String(existing?.compactionReasoningEffort || ''));
            advancedGrid.append(element('p', 'agy-muted', 'Only recognized IDE continuation summaries use this effort. Choose low for faster summaries, or none if your model supports disabling reasoning. Normal chat keeps its settings.'));
            // Native thinking levels for model picker dropdown (replaces duplicate effort-variant entries)
            const thinkingLevelsEditor = createThinkingLevelsEditor(existing?.supportedThinkingLevels, status);
            advancedGrid.append(thinkingLevelsEditor.element);
            const maxOutput = field(advancedGrid, 'Maximum output tokens', 'agy-max-output', existing?.maxOutputTokens != null ? String(existing.maxOutputTokens) : '', 'number');
            const context = field(advancedGrid, 'Context window (tokens)', 'agy-context-window', existing?.contextWindow != null ? String(existing.contextWindow) : '', 'number');
            const compactionThreshold = field(advancedGrid, 'IDE compaction threshold (%)', 'agy-compaction-threshold', existing?.compactionThresholdPercent != null ? String(existing.compactionThresholdPercent) : '', 'number');
            compactionThreshold.min = '10';
            compactionThreshold.max = '90';
            compactionThreshold.placeholder = 'IDE default';
            advancedGrid.append(element('p', 'agy-muted', 'Optional, 10–90% of the actual context window in new tokens since the previous checkpoint. Native counts may differ from provider totals. With many tools, start at 50%; higher values can trim older history before a full checkpoint. Leave blank for IDE defaults. The threshold is capped to reserve the model output limit plus 1,024 tokens. Set accurate context and output limits, then fully quit and reopen the IDE; the model cache may take an additional turn to refresh.'));
            advancedGrid.append(element('p', 'agy-muted', 'IDE 2.5.5 needs at least 50,000 input tokens after those reserves. Its native picker may show a compatibility context, for example 90,000 for a real 85,000-token model. Your saved context and provider limit remain 85,000 in that example, and the custom checkpoint policy uses that real limit.'));
            const timeout = field(advancedGrid, 'Request timeout (milliseconds)', 'agy-timeout', existing?.timeout != null ? String(existing.timeout) : '', 'number');
            const retries = field(advancedGrid, 'Maximum retries (0–5)', 'agy-max-retries', existing?.maxRetries != null ? String(existing.maxRetries) : '', 'number');
            retries.max = '5';
            const vision = selectField(advancedGrid, 'Image input', 'agy-vision', [
                ['', 'Auto detect'],
                ['true', 'Supported'],
                ['false', 'Unsupported'],
            ], existing?.supportsVision == null ? '' : String(existing.supportsVision));
            const rawUrl = selectField(advancedGrid, 'Endpoint path', 'agy-raw-url', [
                ['false', 'Normalize for provider'],
                ['true', 'Use exactly as entered'],
            ], String(existing?.rawUrl === true));
            const tls = selectField(advancedGrid, 'TLS certificates', 'agy-tls', [
                ['false', 'Verify certificates'],
                ['true', 'Allow self-signed certificates'],
            ], String(existing?.allowUnauthorized === true));
            const enabled = selectField(advancedGrid, 'Model state', 'agy-enabled', [
                ['true', 'Enabled'],
                ['false', 'Disabled'],
            ], String(existing?.enabled !== false));
            const initialNativeRoles = Array.isArray(existing?.nativeRoles) ? existing.nativeRoles : [];
            const initialHasOrch = initialNativeRoles.includes('orchestrator');
            const initialHasExec = initialNativeRoles.includes('executor');
            const nativeRoles = selectField(advancedGrid, 'Orchestrator / Executor dropdowns', 'agy-native-roles', [
                ['', 'Off (default)'],
                ['orchestrator', 'Orchestrator only'],
                ['executor', 'Executor only'],
                ['orchestrator,executor', 'Orchestrator and Executor'],
            ], initialHasOrch && initialHasExec
                ? 'orchestrator,executor'
                : initialHasOrch
                    ? 'orchestrator'
                    : initialHasExec
                        ? 'executor'
                        : '');
            advancedGrid.append(element('p', 'agy-muted', 'Optional opt-in to advertise this model in the native Orchestrator Model and/or Executor Model dropdowns on CCPA-routed accounts. Accounts routed to AICode do not list custom models in those dropdowns.'));
            advanced.append(advancedGrid);
            const fallbacks = field(advanced, 'Fallback model configuration names (comma separated)', 'agy-fallback-models', Array.isArray(existing?.fallbackModels) ? existing.fallbackModels.join(', ') : '');
            const headers = jsonField(advanced, 'Custom headers (JSON)', 'agy-custom-headers', existing?.customHeaders);
            const extraBody = jsonField(advanced, 'Additional request fields (JSON)', 'agy-extra-body', existing?.extraBody);
            const systemPrompt = textAreaField(advanced, 'System prompt (added after Antigravity’s own instructions)', 'agy-system-prompt', existing?.systemPrompt, 'For example: Always answer in Turkish.');
            const breaker = existing?.circuitBreaker;
            const breakerGrid = element('div', 'agy-grid');
            const breakerEnabled = selectField(breakerGrid, 'Circuit breaker', 'agy-breaker-enabled', [
                ['', 'Default'],
                ['true', 'Enabled'],
                ['false', 'Disabled'],
            ], breaker?.enabled == null ? '' : String(breaker.enabled));
            const breakerThreshold = field(breakerGrid, 'Failures before cooldown', 'agy-breaker-threshold', breaker?.failureThreshold != null ? String(breaker.failureThreshold) : '', 'number');
            const breakerCooldown = field(breakerGrid, 'Cooldown (milliseconds)', 'agy-breaker-cooldown', breaker?.cooldownMs != null ? String(breaker.cooldownMs) : '', 'number');
            advanced.append(breakerGrid);
            body.append(advanced);
            const discovery = element('div', 'agy-discovery');
            const discoveryFilter = element('div');
            discoveryFilter.hidden = true;
            const discoverySearch = field(discoveryFilter, 'Search provider models', 'agy-discovery-search', '', 'search');
            discoverySearch.placeholder = 'Filter by model name or ID';
            discoverySearch.addEventListener('input', () => showChoices());
            let choices = [];
            const selected = new Set();
            function hasWorkersAuthentication(customHeaders) {
                const authentication = Object.fromEntries(Object.entries(customHeaders || {}).map(([key, value]) => [
                    key.toLowerCase(),
                    typeof value === 'string' ? value.trim() : '',
                ]));
                return !!((apiKey.value.trim() && apiKey.value.trim() !== 'none') ||
                    authentication.authorization ||
                    (authentication['x-auth-key'] && authentication['x-auth-email']));
            }
            function connection() {
                const endpoint = validUrl(apiUrl.value);
                const customHeaders = readJson(headers, 'Custom headers');
                if (workersConnection()) {
                    if (!/^\/client\/v4\/accounts\/[a-f0-9]{32}\/ai\/v1(?:\/chat\/completions)?\/?$/i.test(new URL(endpoint).pathname))
                        throw new Error('Replace ACCOUNT_ID in the Cloudflare API URL with your 32-character Account ID.');
                    if (apiFormat.value !== 'openai')
                        throw new Error('Cloudflare Workers AI requires the OpenAI compatible API format.');
                    if (!hasWorkersAuthentication(customHeaders))
                        throw new Error('Enter a Cloudflare Workers AI API token or authentication headers.');
                }
                return {
                    provider: provider.value,
                    apiUrl: endpoint,
                    apiKey: keylessOpencode() ? 'none' : apiKey.value.trim() || 'none',
                    apiFormat: apiFormat.value,
                    name: existing?.name,
                    allowUnauthorized: tls.value === 'true',
                    externalModelName: modelId.value.trim(),
                    customHeaders,
                    rawUrl: rawUrl.value === 'true',
                    ...(provider.value === 'google-cloudcode'
                        ? {
                            googleAccounts: readAccounts(),
                            googleProject: googleProject.value.trim(),
                            googlePool: {
                                ...initialPool,
                                preferredAccountId: readAccounts().some((account) => account.id === initialPool?.preferredAccountId) ? initialPool?.preferredAccountId : undefined,
                                strategy: poolStrategy.value,
                                nativeFailoverEnabled: nativeFailover.value === 'true',
                                maxConcurrency: readNumber(poolConcurrency, 'Account concurrency', 1),
                                cooldownMs: readNumber(poolCooldown, 'Account cooldown', 1),
                            },
                        }
                        : {}),
                };
            }
            function modelConfig(id, title, localName) {
                if (!id.trim() || /\s/.test(id.trim()))
                    throw new Error('Enter a model ID without spaces.');
                if (preset().keyRequired && !keylessOpencode() && !apiKey.value.trim() && !workersConnection())
                    throw new Error('Enter an API key for this provider.');
                if (provider.value === 'google-cloudcode' && !readAccounts().some((account) => account.enabled !== false))
                    throw new Error('Add and enable at least one Google account.');
                const maxRetries = readNumber(retries, 'Maximum retries');
                if (maxRetries != null && maxRetries > 5)
                    throw new Error('Maximum retries cannot exceed 5.');
                const compactionThresholdPercent = readNumber(compactionThreshold, 'IDE compaction threshold', 10);
                if (compactionThresholdPercent != null && compactionThresholdPercent > 90)
                    throw new Error('IDE compaction threshold cannot exceed 90%.');
                if (compactionThresholdPercent != null && !context.value.trim())
                    throw new Error('Set the actual context window before configuring the IDE compaction threshold.');
                const customHeaders = readJson(headers, 'Custom headers');
                if (customHeaders && Object.values(customHeaders).some((value) => typeof value !== 'string'))
                    throw new Error('Custom header values must be strings.');
                // Prefix model name with provider to avoid collisions across endpoints
                const providerPrefix = provider.value;
                const prefixedName = localName || name.value.trim() || uniqueName(`models/${providerPrefix}/${id}`);
                return {
                    ...(mode === 'edit' && existing ? existing : {}),
                    ...connection(),
                    name: prefixedName,
                    provider: provider.value,
                    apiUrl: apiUrl.value.trim(),
                    apiKey: keylessOpencode() ? 'none' : apiKey.value.trim() || 'none',
                    externalModelName: id.trim(),
                    displayName: title || id.trim(),
                    description: description.value.trim(),
                    enabled: enabled.value === 'true',
                    nativeRoles: nativeRoles.value
                        ? nativeRoles.value.split(',')
                        : undefined,
                    apiFormat: apiFormat.value,
                    googleAccounts: provider.value === 'google-cloudcode' ? readAccounts() : undefined,
                    googleProject: provider.value === 'google-cloudcode' ? googleProject.value.trim() || undefined : undefined,
                    googlePool: provider.value === 'google-cloudcode'
                        ? {
                            ...initialPool,
                            preferredAccountId: readAccounts().some((account) => account.id === initialPool?.preferredAccountId) ? initialPool?.preferredAccountId : undefined,
                            strategy: poolStrategy.value,
                            nativeFailoverEnabled: nativeFailover.value === 'true',
                            maxConcurrency: readNumber(poolConcurrency, 'Account concurrency', 1),
                            cooldownMs: readNumber(poolCooldown, 'Account cooldown', 1),
                        }
                        : undefined,
                    reasoningEffort: effort.value || undefined,
                    compactionReasoningEffort: compactionEffort.value || undefined,
                    compactionThresholdPercent,
                    thinkingBudget: readNumber(thinking, 'Thinking budget'),
                    maxOutputTokens: readNumber(maxOutput, 'Maximum output tokens', 1),
                    contextWindow: readNumber(context, 'Context window', 1),
                    timeout: readNumber(timeout, 'Timeout', 1),
                    maxRetries,
                    fallbackModels: fallbacks.value
                        .split(',')
                        .map((value) => value.trim())
                        .filter(Boolean),
                    customHeaders,
                    extraBody: readJson(extraBody, 'Additional request fields'),
                    systemPrompt: systemPrompt.value.trim() || undefined,
                    supportsVision: vision.value === '' ? undefined : vision.value === 'true',
                    rawUrl: rawUrl.value === 'true',
                    allowUnauthorized: tls.value === 'true',
                    circuitBreaker: breakerEnabled.value || breakerThreshold.value || breakerCooldown.value
                        ? {
                            enabled: breakerEnabled.value !== 'false',
                            failureThreshold: readNumber(breakerThreshold, 'Failure threshold', 1),
                            cooldownMs: readNumber(breakerCooldown, 'Cooldown', 1),
                        }
                        : undefined,
                    // Native thinking levels for model picker dropdown
                    supportedThinkingLevels: thinkingLevelsEditor.readLevels(),
                    ...(existing?.name && mode === 'edit'
                        ? { originalName: existing.name }
                        : existing?.name
                            ? { copyFrom: existing.name }
                            : {}),
                };
            }
            function showChoices() {
                discovery.replaceChildren();
                discoveryFilter.hidden = !choices.length;
                if (!choices.length)
                    return;
                const query = discoverySearch.value.trim().toLowerCase();
                const visible = choices.filter((model) => `${model.displayName || ''} ${model.id}`.toLowerCase().includes(query));
                const toolbar = element('div', 'agy-actions');
                const count = element('span', 'agy-muted', `${visible.length} of ${choices.length} models · ${selected.size} selected`);
                toolbar.append(count, button(query ? 'Select filtered' : 'Select all', () => {
                    for (const model of visible)
                        selected.add(model.id);
                    showChoices();
                }, status), button('Clear selection', () => {
                    selected.clear();
                    showChoices();
                }, status));
                discovery.append(toolbar);
                if (!visible.length)
                    discovery.append(element('p', 'agy-muted', 'No provider models match this search.'));
                for (const model of visible) {
                    const label = element('label', 'agy-choice');
                    const checkbox = element('input');
                    checkbox.type = 'checkbox';
                    checkbox.checked = selected.has(model.id);
                    checkbox.addEventListener('change', () => {
                        if (checkbox.checked)
                            selected.add(model.id);
                        else
                            selected.delete(model.id);
                        count.textContent = `${visible.length} of ${choices.length} models · ${selected.size} selected`;
                    });
                    const choiceDisplay = formatPrefixedDisplay({
                        provider: provider.value,
                        displayName: model.displayName || model.id,
                        name: model.id,
                    });
                    label.append(checkbox, element('span', '', model.displayName && model.displayName !== model.id ? `${choiceDisplay} · ${model.id}` : choiceDisplay));
                    const choiceBadges = formatIntelBadges({
                        provider: provider.value,
                        externalModelName: model.id,
                        displayName: model.displayName || model.id,
                    });
                    if (choiceBadges.length) {
                        const badgesSpan = element('span', 'agy-flyout-badges');
                        for (const b of choiceBadges) {
                            const cls = b === 'Free' ? 'agy-badge agy-badge-free' : b.startsWith('IQ ') ? 'agy-badge agy-badge-iq' : b.endsWith('t/s') ? 'agy-badge agy-badge-speed' : 'agy-badge';
                            badgesSpan.append(element('span', cls, b));
                        }
                        label.append(badgesSpan);
                    }
                    discovery.append(label);
                }
            }
            const actions = element('div', 'agy-actions');
            actions.append(button('Test connection', async () => {
                setStatus(status, 'Testing…');
                const result = requireSuccess(await storageAPI.testModelConnection(connection()));
                setStatus(status, result.message || 'Connection successful.');
            }, status), button('Test generation (may incur charges)', async () => {
                setStatus(status, 'Sending a short generation test…');
                const result = requireSuccess(await storageAPI.testModelGeneration(connection()));
                setStatus(status, result.message || 'Generation succeeded.');
            }, status), button('Fetch provider models', async () => {
                setStatus(status, 'Fetching models…');
                const result = await storageAPI.discoverModels(connection());
                requireSuccess(result);
                choices = result.models || [];
                discoverySearch.value = '';
                selected.clear();
                showChoices();
                setStatus(status, choices.length
                    ? 'Select models below, then choose Add selected.'
                    : 'This provider returned no models. You can enter a model ID manually.');
            }, status), button('Save model', async () => {
                requireSuccess(await storageAPI.saveCustomModel(modelConfig(modelId.value, displayName.value.trim())));
                await modelsChanged();
                close();
            }, status, true));
            body.append(actions, discoveryFilter, discovery);
            body.append(button('Add selected', async () => {
                if (!selected.size)
                    throw new Error('Select at least one model from the fetched list.');
                let saved = 0;
                const usedNames = new Set(modelList.map((m) => m.name));
                const nextUnique = (base) => {
                    let candidate = base;
                    let idx = 2;
                    while (usedNames.has(candidate))
                        candidate = `${base}-${idx++}`;
                    usedNames.add(candidate);
                    return candidate;
                };
                try {
                    for (const choice of choices.filter((model) => selected.has(model.id))) {
                        const prior = modelList.find((model) => model.provider === provider.value &&
                            model.apiUrl === apiUrl.value.trim() &&
                            model.externalModelName === choice.id);
                        const config = modelConfig(choice.id, choice.displayName || choice.id, prior?.name || nextUnique(`models/${provider.value}/${choice.id}`));
                        // Prefer explicit form overrides; otherwise retain the catalog's advertised limits/capabilities.
                        for (const key of ['contextWindow', 'maxOutputTokens', 'supportsVision', 'supportsThinking']) {
                            if (config[key] === undefined && choice[key] !== undefined)
                                config[key] = choice[key];
                        }
                        if (config.supportsThinking === false)
                            delete config.supportedThinkingLevels;
                        if (typeof config.contextWindow === 'number' &&
                            typeof config.maxOutputTokens === 'number' &&
                            config.maxOutputTokens >= config.contextWindow &&
                            !maxOutput.value.trim()) {
                            config.maxOutputTokens = config.contextWindow > 1 ? config.contextWindow - 1 : undefined;
                        }
                        delete config.originalName;
                        if (prior)
                            config.originalName = prior.name;
                        else if (existing?.name)
                            config.copyFrom = existing.name;
                        requireSuccess(await storageAPI.saveCustomModel(config));
                        saved++;
                    }
                }
                finally {
                    if (saved > 0)
                        await modelsChanged();
                }
                setStatus(status, `Saved ${saved} model${saved === 1 ? '' : 's'}.`);
            }, status));
            provider.addEventListener('change', () => {
                apiUrl.value = preset().defaultUrl;
                apiFormat.value = preset().apiFormat;
                apiKey.value = '';
                apiKey.placeholder = preset().keyRequired ? 'Enter provider API key' : 'Optional for local servers';
                updateWorkersHint();
                choices = [];
                selected.clear();
                discoverySearch.value = '';
                showChoices();
                updateGoogleVisibility();
            });
        }
        catch (error) {
            setStatus(status, error instanceof Error ? error.message : 'Could not open model settings.', true);
        }
    }
    async function openImportExport(kind) {
        const { body, status } = openModal(kind === 'export' ? 'Export models' : 'Import models');
        body.append(element('p', 'agy-muted', kind === 'export'
            ? 'Credentials are removed from this export. Add API keys on the destination device.'
            : 'Paste a model configuration as JSON or an exported base64 string. Existing configurations are merged by name.'));
        const input = jsonField(body, 'Configuration', 'agy-config-json', undefined);
        input.rows = 14;
        if (kind === 'export') {
            input.readOnly = true;
            try {
                input.value = JSON.stringify(await electron_1.ipcRenderer.invoke('storage:export-custom-models'), null, 2);
            }
            catch (error) {
                setStatus(status, String(error), true);
            }
            const actions = element('div', 'agy-actions');
            actions.append(button('Select all', () => {
                input.focus();
                input.select();
            }, status), button('Copy JSON', async () => {
                await navigator.clipboard.writeText(input.value);
                setStatus(status, 'Configuration copied.');
            }, status));
            body.append(actions);
        }
        else {
            const file = field(body, 'Or choose a JSON file', 'agy-import-file', '', 'file');
            file.accept = '.json,application/json';
            file.addEventListener('change', async () => {
                try {
                    const selected = file.files?.[0];
                    if (!selected)
                        return;
                    if (selected.size > 2 * 1024 * 1024)
                        throw new Error('Configuration files must be smaller than 2 MB.');
                    input.value = await selected.text();
                }
                catch (error) {
                    setStatus(status, String(error), true);
                }
            });
            body.append(button('Import configuration', async () => {
                if (!input.value.trim())
                    throw new Error('Paste a configuration or choose a file first.');
                const result = requireSuccess(await electron_1.ipcRenderer.invoke('storage:import-custom-models', input.value.trim()));
                await modelsChanged();
                setStatus(status, `Imported ${result.count ?? 0} models. Add any missing API keys before use.`);
            }, status, true));
        }
    }
    async function discoverLocal() {
        const { body, status } = openModal('Local model servers');
        setStatus(status, 'Checking Ollama, LM Studio and llama.cpp on this computer…');
        try {
            const result = (await electron_1.ipcRenderer.invoke('storage:discover-local'));
            requireSuccess(result);
            if (!body.isConnected)
                return;
            setStatus(status, result.servers?.length
                ? 'Choose a server to configure its models.'
                : 'No local model servers were found. Start a server or add its URL manually.');
            for (const server of result.servers || []) {
                const row = element('div', 'agy-row');
                row.append(element('span', '', `${server.provider} · ${server.models.length} models`), element('div', 'agy-muted', server.apiUrl), button('Configure', () => openModelModal({ name: '', provider: server.provider, apiUrl: server.apiUrl, apiKey: 'none', externalModelName: '' }, 'discover'), status));
                body.append(row);
            }
        }
        catch (error) {
            setStatus(status, String(error), true);
        }
    }
    function openGenerationTest(model) {
        const { body, status } = openModal('Test model generation');
        body.append(element('p', '', `Model: ${model.displayName || model.externalModelName || model.name}`));
        body.append(element('p', 'agy-muted', 'Sends one “Reply with OK.” request with a 1024-token output limit using this model’s saved settings. Your provider may charge for the request. No conversation content is sent.'));
        body.append(button('Run generation test', async () => {
            setStatus(status, 'Sending a short generation test…');
            const result = requireSuccess(await storageAPI.testModelGeneration(model));
            setStatus(status, result.message || 'Generation succeeded.');
        }, status, true));
    }
    async function openDiagnostics() {
        const { body, status } = openModal('Proxy diagnostics');
        body.append(element('p', 'agy-muted', 'Measured requests from this proxy process only; restarting clears the history. Up to 200 completed requests are retained. Prompts, responses, URLs and credentials are not recorded. Gateway requests have separate history in its dashboard.'));
        const summary = element('div');
        summary.id = 'agy-diagnostics-summary';
        const search = field(body, 'Filter by model or provider', 'agy-diagnostics-search');
        const recent = element('div');
        const list = element('div');
        list.id = 'agy-diagnostics-requests';
        const output = element('textarea');
        output.id = 'agy-diagnostics-export';
        output.readOnly = true;
        output.rows = 8;
        output.hidden = true;
        output.setAttribute('aria-label', 'Exported diagnostic metadata');
        let snapshot;
        const token = (value) => (typeof value === 'number' ? value.toLocaleString() : 'unknown');
        const render = () => {
            if (!snapshot)
                return;
            const s = snapshot.summary;
            summary.replaceChildren(element('p', '', `${s.requests} completed · ${snapshot.active} active · ${s.succeeded} succeeded · ${s.failed} failed · ${s.cancelled} cancelled`));
            summary.append(element('p', 'agy-muted', s.measuredRequests
                ? `Provider-reported tokens: ${token(s.measuredInputRequests ? s.inputTokens : undefined)} input · ${token(s.measuredOutputRequests ? s.outputTokens : undefined)} output · ${token(s.measuredCachedRequests ? s.cachedTokens : undefined)} cached. Usage received for ${s.measuredRequests} of ${s.requests} requests; totals exclude unknown usage.`
                : 'Token usage: unknown. No provider-reported usage received yet.'));
            recent.replaceChildren();
            if (snapshot.recentModels.length)
                recent.append(element('p', 'agy-muted', `Recently used: ${snapshot.recentModels.join(' · ')}`));
            list.replaceChildren();
            const query = search.value.trim().toLowerCase();
            const rows = snapshot.requests.filter((r) => `${r.model} ${r.provider}`.toLowerCase().includes(query));
            if (!rows.length)
                list.append(element('p', 'agy-muted', 'No matching requests recorded.'));
            for (const r of rows) {
                const row = element('div', 'agy-row');
                row.append(element('strong', '', `${r.model} · ${r.provider}`));
                row.append(element('div', 'agy-muted', `${new Date(r.timestamp).toLocaleTimeString()} · ${r.outcome}${r.status ? ` (HTTP ${r.status})` : ''} · ${r.latencyMs} ms · ${r.kind === 'generation-test' ? 'generation test' : r.stream ? 'streaming' : 'request'}`));
                row.append(element('div', 'agy-muted', `Tokens: ${token(r.inputTokens)} input · ${token(r.outputTokens)} output · ${token(r.cachedTokens)} cached`));
                list.append(row);
            }
        };
        const refresh = async () => {
            snapshot = await electron_1.ipcRenderer.invoke('storage:get-diagnostics');
            requireSuccess(snapshot);
            if (body.isConnected)
                render();
        };
        search.addEventListener('input', render);
        const actions = element('div', 'agy-actions');
        actions.append(button('Refresh diagnostics', refresh, status), button('Export diagnostics', () => {
            output.value = JSON.stringify(snapshot, null, 2);
            output.hidden = false;
            output.focus();
            output.select();
        }, status), button('Clear diagnostic history', async () => {
            requireSuccess(await electron_1.ipcRenderer.invoke('storage:clear-diagnostics'));
            output.value = '';
            output.hidden = true;
            await refresh();
        }, status));
        body.append(summary, recent, actions, output, list);
        await refresh();
    }
    async function openGateway() {
        const { body, status } = openModal('Remote gateway');
        try {
            const saved = (await electron_1.ipcRenderer.invoke('storage:get-gateway'));
            if (!body.isConnected)
                return;
            body.append(element('p', 'agy-muted', 'Connect to your proxy gateway to import its model aliases and open its management dashboard.'));
            const url = field(body, 'Gateway URL', 'agy-gateway-url', saved?.url || '', 'url');
            const token = field(body, 'Gateway token', 'agy-gateway-token', saved?.token || '', 'password');
            const dashboard = field(body, 'Dashboard URL (optional)', 'agy-dashboard-url', saved?.dashboardUrl || '', 'url');
            const config = () => ({
                url: validUrl(url.value),
                token: token.value.trim(),
                dashboardUrl: dashboard.value.trim() ? validUrl(dashboard.value) : '',
            });
            const save = async () => {
                requireSuccess(await electron_1.ipcRenderer.invoke('storage:save-gateway', config()));
            };
            const actions = element('div', 'agy-actions');
            actions.append(button('Save connection', async () => {
                await save();
                setStatus(status, 'Gateway connection saved.');
            }, status, true), button('Test gateway', async () => {
                setStatus(status, 'Connecting…');
                const result = requireSuccess(await electron_1.ipcRenderer.invoke('storage:test-gateway', config()));
                setStatus(status, result.message || 'Gateway reachable and authentication accepted.');
            }, status), button('Import model aliases', async () => {
                await save();
                const result = requireSuccess(await electron_1.ipcRenderer.invoke('storage:import-gateway-models'));
                await modelsChanged();
                setStatus(status, `Imported ${result.count ?? 0} gateway models.`);
            }, status), button('Open dashboard', async () => {
                await save();
                requireSuccess(await electron_1.ipcRenderer.invoke('storage:open-gateway-dashboard'));
            }, status));
            body.append(actions);
        }
        catch (error) {
            setStatus(status, String(error), true);
        }
    }
    function findSettingsMount() {
        // Desktop settings are a modal over /c/...; older layouts use a settings route.
        // A chat span saying "MCP" is not evidence that the settings page is open.
        const settingsRoot = Array.from(document.querySelectorAll('[role="dialog"][aria-label="Settings"],.settings-modal-container,[data-testid="settings-view"],[data-testid="settings-panel"]')).find(isSettingsContent);
        const settingsRoute = /^\/settings(?:\/|$)/i.test(window.location.pathname) || /^#\/?settings(?:\/|\?|$)/i.test(window.location.hash);
        const root = settingsRoot || (settingsRoute ? document.body : null);
        if (!root)
            return null;
        const headings = Array.from(root.querySelectorAll('h1,h2,h3,h4,[role="heading"],div,span'));
        const heading = headings.find((node) => node.children.length === 0 &&
            /^(Models\s*(?:&|and)\s*Usage|Model Settings|MCP Servers|MCP)$/i.test(node.textContent?.trim() || '') &&
            isSettingsContent(node));
        if (heading) {
            const section = heading.closest('section');
            if (section && root.contains(section))
                return section;
            const panel = heading.closest('[role="tabpanel"]');
            if (panel && root.contains(panel))
                return panel;
            let content = heading;
            while (content.parentElement && content.parentElement !== root) {
                if (content.parentElement.classList.contains('overflow-y-auto'))
                    return content;
                content = content.parentElement;
            }
            const fallback = heading.parentElement?.parentElement || heading.parentElement;
            return fallback && root.contains(fallback) ? fallback : root;
        }
        const refresh = findRefreshButton(root);
        const legacy = refresh?.parentElement?.parentElement?.parentElement;
        if (legacy &&
            root.contains(legacy) &&
            isSettingsContent(legacy) &&
            /MCP|Model Context Protocol/i.test(legacy.textContent || ''))
            return legacy;
        return null;
    }
    function injectCustomModelsSection() {
        const mount = findSettingsMount();
        const existing = document.getElementById('agy-custom-models-section');
        if (existing && mount && existing.parentElement === mount)
            return;
        existing?.remove();
        if (!mount)
            return;
        installStyles();
        const section = element('section');
        section.id = 'agy-custom-models-section';
        section.setAttribute('aria-label', 'Custom Models');
        const header = element('div', 'agy-toolbar');
        const addModel = button('Add model', () => openModelModal(), undefined, true);
        addModel.id = 'agy-add-model';
        header.append(element('h2', '', 'Custom Models'), addModel);
        const actions = element('div', 'agy-actions');
        actions.append(button('Discover local', discoverLocal), button('Import', () => openImportExport('import')), button('Export', () => openImportExport('export')), button('Remote gateway', openGateway), button('Diagnostics', openDiagnostics));
        const search = field(section, 'Search models', 'agy-model-search', searchTerm, 'search');
        search.placeholder = 'Search by name, model ID or provider';
        search.addEventListener('input', () => {
            searchTerm = search.value.trim().toLowerCase();
            void renderCustomModelsList();
        });
        const content = element('div');
        content.id = 'agy-custom-models-content';
        const fleet = element('div', 'agy-fleet');
        fleet.id = 'agy-google-account-pool-section';
        fleet.setAttribute('aria-label', 'Google account fleet and quotas');
        fleet.hidden = true;
        const status = statusNode();
        status.id = 'agy-main-status';
        section.prepend(header, element('p', 'agy-muted', 'Provider connections, local models and remote gateways.'), actions);
        section.append(status, fleet, content);
        mount.append(section);
        void renderCustomModelsList();
    }
    let pickerSearch;
    function pickerVisible(menu) {
        if (!menu.isConnected)
            return false;
        for (let node = menu; node; node = node.parentElement) {
            if (node.hidden || node.getAttribute('aria-hidden') === 'true' || node.getAttribute('data-state') === 'closed')
                return false;
            const style = window.getComputedStyle(node);
            if (style.display === 'none' || style.visibility === 'hidden')
                return false;
        }
        return true;
    }
    function checkModelPickerSearch() {
        if (pickerSearch) {
            if (pickerVisible(pickerSearch.menu)) {
                pickerSearch.update();
                return;
            }
            pickerSearch.cleanup();
            pickerSearch = undefined;
        }
        const menus = Array.from(document.querySelectorAll('[role="menu"], [role="listbox"]'));
        const menu = menus.find((candidate) => {
            if (!pickerVisible(candidate) || candidate.closest('#agy-modal-overlay, #agy-custom-models-section') ||
                candidate.parentElement?.closest('[role="menu"], [role="listbox"]') ||
                candidate.matches('[data-radix-menu-sub-content], [data-radix-dropdown-menu-sub-content]'))
                return false;
            const trigger = document.getElementById(candidate.getAttribute('aria-labelledby') || '');
            if (trigger?.closest('[role="menuitem"], [role="menuitemradio"]'))
                return false;
            const leaves = Array.from(candidate.querySelectorAll('*')).filter((node) => !node.children.length);
            const labels = leaves.map((node) => node.textContent?.trim() || '').filter(Boolean);
            return labels.slice(0, 2).includes('Model') && labels.some((label) => /^View\s+Usage$/i.test(label));
        });
        if (!menu)
            return;
        installStyles();
        const box = element('div', 'agy-model-search-box');
        const input = element('input', 'agy-model-search-input');
        input.type = 'search';
        input.placeholder = 'Search models…';
        input.setAttribute('aria-label', 'Search models');
        const controls = element('div', 'agy-picker-controls');
        const sortSelect = element('select', 'agy-picker-select');
        sortSelect.setAttribute('aria-label', 'Sort models');
        const pickerSortValue = sortMode === 'provider' ? 'name' : sortMode;
        for (const [val, lbl] of [
            ['name', 'Sort: Name'],
            ['intelligence', 'Sort: AA Intelligence'],
            ['speed', 'Sort: Speed (tok/s)'],
            ['latency', 'Sort: Latency (TTFT)'],
            ['price', 'Sort: Price (Low→High)'],
        ]) {
            const opt = element('option', '', lbl);
            opt.value = val;
            if (val === pickerSortValue)
                opt.selected = true;
            sortSelect.append(opt);
        }
        const usageQuickBtn = element('button', 'agy-picker-btn', 'Usage ↗');
        usageQuickBtn.type = 'button';
        usageQuickBtn.title = 'Open provider usage/quota in small corner window';
        controls.append(sortSelect, usageQuickBtn);
        const empty = element('div', 'agy-model-no-results', 'No matching models');
        empty.hidden = true;
        box.append(input, controls);
        const header = Array.from(menu.querySelectorAll('*')).find((node) => !node.children.length && node.textContent?.trim() === 'Model');
        (header || menu).insertAdjacentElement(header ? 'afterend' : 'afterbegin', box);
        box.after(empty);
        const otherBtn = element('button', 'agy-other-models-item');
        otherBtn.type = 'button';
        otherBtn.hidden = true;
        otherBtn.setAttribute('aria-haspopup', 'menu');
        otherBtn.setAttribute('aria-expanded', 'false');
        const otherLabel = element('span', '', 'Other Models');
        const otherArrow = element('span', 'agy-flyout-chevron', '›');
        otherBtn.append(otherLabel, otherArrow);
        const viewUsageNode = Array.from(menu.querySelectorAll('[role="menuitem"], [role="menuitemradio"], [role="option"], button'))
            .find((node) => /^View\s+Usage$/i.test(node.textContent?.trim() || ''));
        if (viewUsageNode)
            viewUsageNode.insertAdjacentElement('beforebegin', otherBtn);
        else
            menu.append(otherBtn);
        const providerFlyout = element('div', 'agy-flyout-panel');
        providerFlyout.setAttribute('role', 'menu');
        providerFlyout.hidden = true;
        const modelFlyout = element('div', 'agy-flyout-panel');
        modelFlyout.setAttribute('role', 'menu');
        modelFlyout.hidden = true;
        const thinkingFlyout = element('div', 'agy-flyout-panel agy-thinking-flyout');
        thinkingFlyout.setAttribute('role', 'menu');
        thinkingFlyout.hidden = true;
        document.body.append(providerFlyout, modelFlyout, thinkingFlyout);
        let flyoutHideTimer;
        let activeProviderId;
        let lastFlyoutSig = '';
        const clearFlyoutTimer = () => {
            if (flyoutHideTimer) {
                clearTimeout(flyoutHideTimer);
                flyoutHideTimer = undefined;
            }
        };
        const hideFlyouts = () => {
            clearFlyoutTimer();
            if (!providerFlyout.hidden)
                providerFlyout.hidden = true;
            if (!modelFlyout.hidden)
                modelFlyout.hidden = true;
            if (!thinkingFlyout.hidden)
                thinkingFlyout.hidden = true;
            otherBtn.removeAttribute('data-active');
            otherBtn.setAttribute('aria-expanded', 'false');
            activeProviderId = undefined;
        };
        const scheduleHideFlyouts = () => {
            clearFlyoutTimer();
            flyoutHideTimer = setTimeout(() => {
                if (!otherBtn.matches(':hover') &&
                    !providerFlyout.matches(':hover') &&
                    !modelFlyout.matches(':hover') &&
                    !thinkingFlyout.matches(':hover')) {
                    hideFlyouts();
                }
            }, 150);
        };
        const positionFlyout = (panel, anchor) => {
            const rect = anchor.getBoundingClientRect();
            const pad = 12;
            const maxH = Math.max(160, Math.min(420, window.innerHeight - pad * 2));
            panel.style.maxHeight = `${maxH}px`;
            const measured = panel.getBoundingClientRect();
            const panelWidth = Math.max(measured.width || panel.offsetWidth || 260, 140);
            const panelHeight = Math.min(measured.height || panel.scrollHeight || 280, maxH);
            const maxTop = Math.max(pad, window.innerHeight - panelHeight - pad);
            panel.style.top = `${Math.max(pad, Math.min(rect.top, maxTop))}px`;
            const rightSpace = window.innerWidth - rect.right - pad;
            if (rightSpace >= panelWidth) {
                panel.style.left = `${rect.right + 4}px`;
            }
            else {
                panel.style.left = `${Math.max(pad, rect.left - panelWidth - 4)}px`;
            }
        };
        const displays = new Map();
        const items = () => Array.from(menu.querySelectorAll('[role="menuitem"], [role="menuitemradio"], [role="option"], button'))
            .filter((node) => !node.parentElement?.closest('[role="menuitem"], [role="menuitemradio"], [role="option"]') &&
            !node.closest('.agy-model-search-box') && !node.classList.contains('agy-other-models-item') &&
            !/^View\s+Usage/i.test(node.textContent?.trim() || ''));
        const restore = (node) => {
            const old = displays.get(node);
            if (!old)
                return;
            if (old.value)
                node.style.setProperty('display', old.value, old.priority);
            else
                node.style.removeProperty('display');
            displays.delete(node);
        };
        const hideNode = (node) => {
            if (!displays.has(node)) {
                displays.set(node, { value: node.style.getPropertyValue('display'), priority: node.style.getPropertyPriority('display') });
                node.style.setProperty('display', 'none', 'important');
            }
        };
        const matchCustomModel = (node, customModels) => {
            const text = (node.textContent || '').trim();
            if (!text)
                return undefined;
            const sortedByLen = [...customModels].sort((a, b) => (b.displayName || b.name || '').length - (a.displayName || a.name || '').length);
            const suffixRe = /^(?:$|[\s\u00a0]|(?:Off|Minimal|Low|Medium|High|XHigh|Max|New)\b)/i;
            return sortedByLen.find((m) => {
                const label = (m.displayName || m.name || '').trim();
                if (!label)
                    return false;
                if (text === label)
                    return true;
                if (text.startsWith(label))
                    return suffixRe.test(text.slice(label.length));
                const ext = (m.externalModelName || '').trim();
                if (ext && text.startsWith(ext))
                    return suffixRe.test(text.slice(ext.length));
                return false;
            });
        };
        let groupedByProvider = new Map();
        const selectModelWithThinkingLevel = (node, levelLabel) => {
            hideFlyouts();
            restore(node);
            node.dispatchEvent(new PointerEvent('pointermove', { bubbles: true }));
            node.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
            node.focus();
            setTimeout(() => {
                const subMenus = Array.from(document.querySelectorAll('[data-radix-menu-sub-content], [data-radix-dropdown-menu-sub-content]')).filter((el) => pickerVisible(el));
                for (const sub of subMenus) {
                    const target = Array.from(sub.querySelectorAll('[role="menuitem"], [role="menuitemradio"], [role="option"], button')).find((el) => (el.textContent || '').trim().toLowerCase() === levelLabel.toLowerCase());
                    if (target) {
                        target.click();
                        return;
                    }
                }
                node.click();
            }, 60);
        };
        const renderThinkingFlyout = (model, node, anchor) => {
            const levels = model.supportedThinkingLevels || [];
            if (!levels.length) {
                thinkingFlyout.hidden = true;
                return;
            }
            thinkingFlyout.replaceChildren();
            for (const lvl of levels) {
                const btn = element('button', 'agy-flyout-row');
                btn.type = 'button';
                btn.append(element('span', 'agy-flyout-name', lvl.displayName));
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectModelWithThinkingLevel(node, lvl.displayName);
                });
                thinkingFlyout.append(btn);
            }
            thinkingFlyout.hidden = false;
            positionFlyout(thinkingFlyout, anchor);
        };
        const renderModelFlyout = (providerId, anchor) => {
            activeProviderId = providerId;
            thinkingFlyout.hidden = true;
            const entries = groupedByProvider.get(providerId) || [];
            const order = sortModelsByMode(entries.map((e) => e.model), sortMode);
            const remaining = [...entries];
            const sortedEntries = [];
            for (const model of order) {
                const idx = remaining.findIndex((entry) => entry.model === model);
                if (idx >= 0)
                    sortedEntries.push(remaining.splice(idx, 1)[0]);
            }
            const countsByModel = new Map();
            for (const entry of sortedEntries) {
                countsByModel.set(entry.model, (countsByModel.get(entry.model) || 0) + 1);
            }
            modelFlyout.replaceChildren();
            for (const { model, node } of sortedEntries) {
                const row = element('button', 'agy-flyout-row');
                row.type = 'button';
                const rawLabel = (model.displayName || model.name || '').trim();
                let cleanLabel = stripProviderPrefix(rawLabel, model.provider);
                if ((countsByModel.get(model) || 0) > 1) {
                    const nodeText = (node.textContent || '').trim();
                    const suffix = nodeText.startsWith(rawLabel) ? nodeText.slice(rawLabel.length).trim() : '';
                    if (suffix)
                        cleanLabel = `${cleanLabel} ${suffix}`;
                }
                const nameSpan = element('span', 'agy-flyout-name', cleanLabel);
                const badgesSpan = element('span', 'agy-flyout-badges');
                for (const b of formatIntelBadges(model)) {
                    const cls = b === 'Free' ? 'agy-badge agy-badge-free' : b.startsWith('IQ ') ? 'agy-badge agy-badge-iq' : b.endsWith('t/s') ? 'agy-badge agy-badge-speed' : 'agy-badge';
                    badgesSpan.append(element('span', cls, b));
                }
                row.append(nameSpan, badgesSpan);
                if (model.supportedThinkingLevels?.length) {
                    row.append(element('span', 'agy-flyout-chevron', '›'));
                }
                const tooltip = formatIntelTooltip(model);
                row.title = tooltip ? `${rawLabel} (${model.externalModelName}) — ${tooltip}` : `${rawLabel} (${model.externalModelName})`;
                row.addEventListener('mouseenter', () => {
                    clearFlyoutTimer();
                    for (const child of Array.from(modelFlyout.children))
                        child.removeAttribute('data-active');
                    row.setAttribute('data-active', 'true');
                    renderThinkingFlyout(model, node, row);
                });
                row.addEventListener('click', (e) => {
                    e.stopPropagation();
                    hideFlyouts();
                    node.click();
                });
                modelFlyout.append(row);
            }
            modelFlyout.hidden = !sortedEntries.length;
            if (!modelFlyout.hidden)
                positionFlyout(modelFlyout, anchor);
        };
        const renderProviderFlyout = () => {
            providerFlyout.replaceChildren();
            const providers = Array.from(groupedByProvider.keys()).sort((a, b) => providerShortLabel(a).localeCompare(providerShortLabel(b)));
            for (const pid of providers) {
                const count = groupedByProvider.get(pid)?.length || 0;
                const row = element('div', 'agy-flyout-row');
                row.setAttribute('role', 'menuitem');
                row.tabIndex = 0;
                row.dataset.providerId = pid;
                if (pid === activeProviderId)
                    row.setAttribute('data-active', 'true');
                const label = element('span', 'agy-flyout-name');
                label.append(document.createTextNode(providerShortLabel(pid)), element('span', 'agy-flyout-count', `${count}`));
                const uBtn = element('button', 'agy-picker-icon-btn', '↗');
                uBtn.type = 'button';
                uBtn.title = `Open ${providerShortLabel(pid)} usage/quota window`;
                uBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    void openProviderUsageWindow(pid);
                });
                const arrow = element('span', 'agy-flyout-chevron', '›');
                row.append(label, uBtn, arrow);
                const activateRow = () => {
                    clearFlyoutTimer();
                    for (const child of Array.from(providerFlyout.children))
                        child.removeAttribute('data-active');
                    row.setAttribute('data-active', 'true');
                    renderModelFlyout(pid, row);
                };
                row.addEventListener('mouseenter', activateRow);
                row.addEventListener('click', (e) => {
                    e.stopPropagation();
                    activateRow();
                });
                row.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
                        e.preventDefault();
                        e.stopPropagation();
                        activateRow();
                    }
                    else if (e.key === 'Escape') {
                        e.preventDefault();
                        hideFlyouts();
                        otherBtn.focus();
                    }
                });
                providerFlyout.append(row);
            }
        };
        const openProviderFlyout = () => {
            clearFlyoutTimer();
            otherBtn.setAttribute('data-active', 'true');
            otherBtn.setAttribute('aria-expanded', 'true');
            renderProviderFlyout();
            providerFlyout.hidden = false;
            positionFlyout(providerFlyout, otherBtn);
        };
        const computeFlyoutSignature = () => {
            const keys = Array.from(groupedByProvider.keys()).sort();
            return `${sortMode}|${liveIntel.fetchedAt}|${keys.map((k) => `${k}:${groupedByProvider.get(k)?.length || 0}`).join(',')}`;
        };
        const update = () => {
            const query = input.value.trim().toLowerCase();
            const customModels = customModelsCache.models;
            groupedByProvider = new Map();
            let matches = 0;
            if (query) {
                hideFlyouts();
                if (!otherBtn.hidden)
                    otherBtn.hidden = true;
                for (const node of items()) {
                    const matched = (node.textContent || '').toLowerCase().includes(query);
                    if (matched) {
                        if (displays.has(node))
                            restore(node);
                        if (pickerVisible(node))
                            matches++;
                    }
                    else
                        hideNode(node);
                }
            }
            else {
                for (const node of items()) {
                    const matchedCustom = customModels.length ? matchCustomModel(node, customModels) : undefined;
                    if (matchedCustom) {
                        hideNode(node);
                        const list = groupedByProvider.get(matchedCustom.provider) || [];
                        list.push({ model: matchedCustom, node });
                        groupedByProvider.set(matchedCustom.provider, list);
                    }
                    else {
                        if (displays.has(node))
                            restore(node);
                        if (pickerVisible(node))
                            matches++;
                    }
                }
                const totalCustom = Array.from(groupedByProvider.values()).reduce((sum, list) => sum + list.length, 0);
                const nextHidden = totalCustom === 0;
                if (otherBtn.hidden !== nextHidden)
                    otherBtn.hidden = nextHidden;
                const nextLabel = `Other Models (${totalCustom})`;
                if (otherLabel.textContent !== nextLabel)
                    otherLabel.textContent = nextLabel;
                const sig = computeFlyoutSignature();
                if (!providerFlyout.hidden && sig !== lastFlyoutSig) {
                    lastFlyoutSig = sig;
                    if (activeProviderId && !groupedByProvider.has(activeProviderId))
                        activeProviderId = undefined;
                    renderProviderFlyout();
                    if (activeProviderId) {
                        const activeRow = providerFlyout.querySelector('[data-active="true"]') || providerFlyout;
                        renderModelFlyout(activeProviderId, activeRow);
                    }
                    else {
                        modelFlyout.hidden = true;
                    }
                }
                else if (providerFlyout.hidden) {
                    lastFlyoutSig = sig;
                }
            }
            const hidden = !query || matches > 0;
            if (empty.hidden !== hidden)
                empty.hidden = hidden;
        };
        otherBtn.addEventListener('mouseenter', openProviderFlyout);
        otherBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (providerFlyout.hidden)
                openProviderFlyout();
            else
                (providerFlyout.querySelector('.agy-flyout-row'))?.focus();
        });
        otherBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
                e.preventDefault();
                openProviderFlyout();
            }
            else if (e.key === 'Escape') {
                hideFlyouts();
            }
        });
        otherBtn.addEventListener('mouseleave', scheduleHideFlyouts);
        providerFlyout.addEventListener('mouseenter', clearFlyoutTimer);
        providerFlyout.addEventListener('mouseleave', scheduleHideFlyouts);
        modelFlyout.addEventListener('mouseenter', clearFlyoutTimer);
        modelFlyout.addEventListener('mouseleave', scheduleHideFlyouts);
        thinkingFlyout.addEventListener('mouseenter', clearFlyoutTimer);
        thinkingFlyout.addEventListener('mouseleave', scheduleHideFlyouts);
        for (const ev of ['pointerdown', 'mousedown', 'click']) {
            box.addEventListener(ev, (e) => e.stopPropagation());
            providerFlyout.addEventListener(ev, (e) => e.stopPropagation());
            modelFlyout.addEventListener(ev, (e) => e.stopPropagation());
            thinkingFlyout.addEventListener(ev, (e) => e.stopPropagation());
            otherBtn.addEventListener(ev, (e) => e.stopPropagation());
        }
        sortSelect.addEventListener('change', () => {
            const nextSort = sortSelect.value;
            sortMode = VALID_SORT_MODES.includes(nextSort) ? nextSort : 'name';
            writeLocal('agy.pickerSort', sortMode);
            lastFlyoutSig = computeFlyoutSignature();
            if (activeProviderId) {
                const activeRow = providerFlyout.querySelector('[data-active="true"]') || providerFlyout;
                renderModelFlyout(activeProviderId, activeRow);
            }
        });
        usageQuickBtn.addEventListener('click', () => {
            const pid = activeProviderId || Array.from(groupedByProvider.keys())[0] || 'openrouter';
            void openProviderUsageWindow(pid);
        });
        input.addEventListener('input', update);
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !input.value)
                return;
            event.stopPropagation();
            if (event.key === 'Escape') {
                event.preventDefault();
                input.value = '';
                update();
            }
            else if (event.key === 'Enter' || event.key === 'ArrowDown') {
                event.preventDefault();
                const first = items().find((node) => pickerVisible(node) && node.getAttribute('aria-disabled') !== 'true' && !node.disabled);
                if (event.key === 'Enter')
                    first?.click();
                else
                    first?.focus();
            }
        });
        pickerSearch = {
            menu,
            update,
            cleanup: () => {
                hideFlyouts();
                for (const node of displays.keys())
                    restore(node);
                box.remove();
                empty.remove();
                otherBtn.remove();
                providerFlyout.remove();
                modelFlyout.remove();
                thinkingFlyout.remove();
            },
        };
        void Promise.all([getCustomModelsForInjection(), refreshLiveIntel()]).then(() => {
            if (pickerSearch?.menu === menu && pickerVisible(menu))
                update();
        });
        update();
        setTimeout(() => { if (box.isConnected && pickerVisible(menu))
            input.focus(); }, 0);
    }
    function setupInjectionObserver() {
        injectCustomModelsSection();
        if (!document.body)
            return;
        checkModelPickerSearch();
        fleetTimer = setInterval(() => { void refreshFleetQuotas(); }, 30000);
        let pending;
        const observer = new MutationObserver((records) => {
            if (Array.isArray(records) && records.length > 0) {
                const relevant = records.some((record) => {
                    const target = record?.target;
                    if (!target || typeof target.closest !== 'function')
                        return true;
                    return !target.closest('.agy-flyout-panel, .agy-model-search-box');
                });
                if (!relevant)
                    return;
            }
            if (pending)
                clearTimeout(pending);
            pending = setTimeout(() => {
                pending = undefined;
                injectCustomModelsSection();
                checkModelPickerSearch();
            }, 150);
        });
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['hidden', 'aria-hidden', 'class', 'style', 'data-state'],
        });
        window.addEventListener('pagehide', () => {
            observer.disconnect();
            if (pending)
                clearTimeout(pending);
            if (fleetTimer)
                clearInterval(fleetTimer);
            pickerSearch?.cleanup();
            pickerSearch = undefined;
            hierarchicalCleanup?.();
            hierarchicalCleanup = undefined;
        }, { once: true });
    }
    // --- Network Interceptor for Model Injection --------------------------
    function isSafeToIntercept(url) {
        // Never touch the internal Connect-RPC LanguageServerService channel —
        // those responses are protocol-framed, not plain JSON, and rewriting
        // them corrupts the renderer's RPC client / store hydration.
        if (url.includes('exa.language_server_pb.'))
            return false;
        if (url.includes('/LanguageServerService/'))
            return false;
        return true;
    }
    function isJsonResponse(contentType) {
        return contentType?.split(';', 1)[0].trim().toLowerCase() === 'application/json';
    }
    const customModelsCache = { models: [], ts: 0 };
    function injectMissingCustomModels(parsed, customModels) {
        const key = ['models', 'availableModels', 'available_models'].find((name) => parsed[name] !== undefined) || 'models';
        const collection = parsed[key];
        // Preserve list/protocol shapes we do not own; the proxy handles array catalogs.
        if (collection !== undefined && (!collection || typeof collection !== 'object' || Array.isArray(collection)))
            return false;
        const modelsObj = (collection || {});
        const legacySlug = (model) => 'custom-' + String(model.externalModelName || model.name || '')
            .replace(/^models\//, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase();
        const usedLabels = new Set(Object.values(modelsObj).map((entry) => entry?.displayName).filter((label) => typeof label === 'string'));
        let changed = false;
        for (const model of customModels) {
            if (model.nativePickerAvailable === false)
                continue;
            const authoritative = typeof model.nativeCatalogId === 'string' && typeof model.nativeModelId === 'string';
            const slug = authoritative ? model.nativeCatalogId : legacySlug(model);
            // Compatibility with older IPC: never guess a shared external alias for effort variants.
            if (!authoritative && customModels.filter((other) => legacySlug(other) === slug).length !== 1)
                continue;
            const placeholder = authoritative ? model.nativeModelId : 'MODEL_PLACEHOLDER_M' +
                (400 + hashCodeStr(String(model.displayName || model.name || 'custom-model').toLowerCase()) % 200);
            const baseLabel = model.displayName || model.name;
            // The proxy is authoritative. Reinjection must not overwrite its capabilities or add a legacy duplicate.
            if (Object.prototype.hasOwnProperty.call(modelsObj, slug) || Object.entries(modelsObj).some(([id, entry]) => id.startsWith('custom-') && entry?.model === placeholder && entry.displayName === baseLabel))
                continue;
            let displayName = baseLabel;
            if (usedLabels.has(displayName) || customModels.filter((entry) => (entry.displayName || entry.name) === baseLabel).length > 1)
                displayName = `${baseLabel} (${String(model.name).replace(/^models\//, '')})`;
            let suffix = 2;
            while (usedLabels.has(displayName))
                displayName = `${baseLabel} (${String(model.name).replace(/^models\//, '')} #${suffix++})`;
            usedLabels.add(displayName);
            modelsObj[slug] = {
                displayName, recommended: true,
                maxTokens: model.nativeContextWindow || model.contextWindow || 1048576,
                maxOutputTokens: model.nativeMaxOutputTokens || model.maxOutputTokens || 4096,
                tokenizerType: 'LLAMA_WITH_SPECIAL', model: placeholder,
                apiProvider: 'API_PROVIDER_GOOGLE_GEMINI', modelProvider: 'MODEL_PROVIDER_GOOGLE',
                ...(authoritative && model.nativeModelExperiments ? { modelExperiments: model.nativeModelExperiments } : {}),
            };
            changed = true;
        }
        if (changed)
            parsed[key] = modelsObj;
        return changed;
    }
    async function getCustomModelsForInjection() {
        if (Date.now() - customModelsCache.ts < 30000)
            return customModelsCache.models;
        try {
            customModelsCache.models = (await storageAPI.getCustomModels()).filter((model) => model.enabled !== false);
            customModelsCache.ts = Date.now();
        }
        catch {
            /* ignore */
        }
        return customModelsCache.models;
    }
    // Intercept XHR to inject custom models into GetAvailableModels responses
    const origXHROpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url, async, username, password) {
        this._agy_url = typeof url === 'string' ? url : url.toString();
        this._agy_method = method;
        this._agy_async = async !== false;
        return origXHROpen.call(this, method, url, async !== false, username, password);
    };
    const origXHRSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function (body) {
        const url = this._agy_url || '';
        if ((url.includes('GetAvailableModels') || url.includes('fetchAvailableModels')) && isSafeToIntercept(url)) {
            // Warm the cache without delaying native XHR events. If it is not ready by
            // DONE, leave the response alone; load/readystatechange ordering must survive.
            if (this._agy_async)
                void getCustomModelsForInjection();
            const origOnReady = this.onreadystatechange;
            this.onreadystatechange = (ev) => {
                if (this.readyState === 4 &&
                    this.status === 200 &&
                    (this.responseType === '' || this.responseType === 'text') &&
                    isJsonResponse(this.getResponseHeader('content-type'))) {
                    const customModels = customModelsCache.models;
                    if (customModels && customModels.length > 0) {
                        try {
                            const responseText = this.responseText;
                            if (responseText && responseText.length > 10) {
                                const parsed = JSON.parse(responseText);
                                if (injectMissingCustomModels(parsed, customModels)) {
                                    // Override only a changed response; keep native event ordering intact.
                                    Object.defineProperty(this, 'responseText', { value: JSON.stringify(parsed), writable: true });
                                    Object.defineProperty(this, 'response', { value: JSON.stringify(parsed), writable: true });
                                }
                            }
                        }
                        catch {
                            /* ignore parse errors */
                        }
                    }
                }
                if (origOnReady)
                    origOnReady.call(this, ev);
            };
        }
        return origXHRSend.call(this, body);
    };
    // Intercept fetch responses for model endpoints
    const origFetch = window.fetch;
    window.fetch = async function (input, init) {
        const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        const response = await origFetch.call(window, input, init);
        if ((url.includes('GetAvailableModels') || url.includes('fetchAvailableModels')) &&
            isSafeToIntercept(url) &&
            response.ok) {
            if (!isJsonResponse(response.headers.get('content-type'))) {
                return response;
            }
            const customModels = await getCustomModelsForInjection();
            if (customModels && customModels.length > 0) {
                try {
                    const cloned = response.clone();
                    const text = await cloned.text();
                    if (text && text.length > 10) {
                        const parsed = JSON.parse(text);
                        if (!injectMissingCustomModels(parsed, customModels))
                            return response;
                        return new Response(JSON.stringify(parsed), {
                            status: response.status,
                            statusText: response.statusText,
                            headers: response.headers,
                        });
                    }
                }
                catch {
                    /* ignore parse errors */
                }
            }
        }
        return response;
    };
    function hashCodeStr(s) {
        let h = 5381;
        for (let i = 0; i < s.length; i++) {
            h = (h << 5) + h + s.charCodeAt(i);
            h = h & h;
        }
        return Math.abs(h);
    }
    // Start the observer
    setupInjectionObserver();
});
//# sourceMappingURL=customPreload.js.map