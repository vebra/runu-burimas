import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
const SUPABASE_URL = Deno.env.get('SUPABASE_URL') ?? '';
const SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';

// Pokalbis atviras ir neprisijungusiems lankytojams, o kiekvienas atsakymas kainuoja,
// todėl ribojamas ir užklausos dydis, ir užklausų skaičius.
const MAX_MESSAGE_CHARS = 1000;        // viena lankytojo žinutė
const MAX_HISTORY_MESSAGES = 10;       // kiek ankstesnių žinučių perduodama modeliui
const MAX_HISTORY_ITEM_CHARS = 1500;   // ilgesnė istorijos žinutė patrumpinama
const MAX_BODY_CHARS = 40_000;         // visa užklausa
const VISITOR_LIMIT_PER_HOUR = 20;     // vienam lankytojui
const GLOBAL_LIMIT_PER_HOUR = 200;     // visiems kartu – saugiklis, jei kas keistų IP adresus

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

type Lang = 'lt' | 'en';
type ChatTurn = { role: 'user' | 'assistant'; content: string };

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

/** Lankytojo kodas ribai skaičiuoti: IP adreso HMAC, kad pats adresas nebūtų saugomas bazėje */
async function visitorBucket(req: Request): Promise<string> {
  const ip = req.headers.get('cf-connecting-ip')
    ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    ?? 'unknown';
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(SERVICE_ROLE_KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  );
  const digest = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(ip));
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `ip:${hex.slice(0, 32)}`;
}

/** Priskaičiuoja užklausą ir grąžina, ar riba dar neviršyta (SQL funkcija chat_rate_limit_hit) */
async function underLimit(bucket: string, limit: number): Promise<boolean> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/chat_rate_limit_hit`, {
      method: 'POST',
      headers: {
        apikey: SERVICE_ROLE_KEY,
        Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ p_bucket: bucket, p_limit: limit }),
    });
    if (!res.ok) {
      console.error('Rate limit check failed:', res.status, await res.text());
      return true;
    }
    return (await res.json()) !== false;
  } catch (error) {
    // Jei skaitiklis nepasiekiamas, pokalbis lieka veikti – dydžio ribos galioja vis tiek
    console.error('Rate limit check error:', error);
    return true;
  }
}

/** Iš naršyklės atsiųstos istorijos palieka tik lankytojo ir asistento žinutes, apriboja jų skaičių ir ilgį */
function cleanHistory(raw: unknown, message: string): ChatTurn[] {
  if (!Array.isArray(raw)) return [];
  const turns: ChatTurn[] = [];
  for (const item of raw) {
    const role = (item as { role?: unknown } | null)?.role;
    const content = (item as { content?: unknown } | null)?.content;
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string' || !content.trim()) continue;
    turns.push({ role, content: content.slice(0, MAX_HISTORY_ITEM_CHARS) });
  }
  // Naršyklė dabartinę žinutę įdeda ir į istorijos galą – ji pridedama atskirai
  const last = turns[turns.length - 1];
  if (last && last.role === 'user' && last.content.trim() === message) turns.pop();
  return turns.slice(-MAX_HISTORY_MESSAGES);
}

const SYSTEM_PROMPT_LT = `Tu esi "Runų Būrimas" programėlės pagalbos asistentas. Atsakyk mandagiai, trumpai ir aiškiai.

## Apie Runų Būrimą
Runų Būrimas – tai moderni internetinė platforma, skirta senovės skandinavų (Elder Futhark) runų būrimui ir interpretacijai. Naudojame AI technologijas personalizuotoms runų interpretacijoms.

## Būrimo tipai
- **Dienos Runa** – vienos runos traukimas kasdieniam patarimui (nemokamai)
- **Taip/Ne Runa** – atsakymas į klausimą (nemokamai 1 klausimas per savaitę, neribotai su Premium)
- **Trijų Runų Būrimas** – praeitis, dabartis, ateitis (registruotiems nariams 1 nemokamas būrimas išbandymui iš viso, neribotai su Premium)
- **Penkių Runų Kryžius** – gilesnė analizė (Premium)
- **Septynių Runų Žemėlapis** – plati analizė (Premium)
- **Meilės Skaitymas** – santykių analizė (Premium)
- **Celtic Kryžius** – 10 runų išsami analizė (Premium)
- **Runų Horoskopas** – gimimo runa nemokamai; savaitės, mėnesio ir metų prognozės (Premium)
- **12 Runų Metams** (puslapis /metu-runos) – po vieną runą kiekvienam metų mėnesiui; runos traukiamos vieną kartą ir lieka visiems metams. Nemokamai – tik sausio runa; visi 12 mėnesių, AI metų prognozė ir atsisiunčiamas metų lapas – Premium
- **Kūčių Būrimas** (puslapis /kuciu-burimas) – trys runos: ką palikti senuosiuose metuose, ką pasiimti ir ko laukti. Atviras tik gruodžio 24–26 d., vienas būrimas per metus, nemokamas visiems; AI interpretacija – Premium

## Kitos funkcijos
- **Runų Biblioteka** – visų 24 Elder Futhark runų aprašymai
- **Runų Konverteris** – teksto vertimas į runas
- **Būrimų istorija** – ankstesnių būrimų peržiūra (nemokamai matomas 1 naujausias įrašas, visa istorija su Premium)
- **Runų Dienoraštis** – asmeninių įrašų vedimas (nauji įrašai tik su Premium; anksčiau parašyti įrašai lieka matomi)

## Kainos ir nemokamas išbandymas
- **Nemokama versija**: Dienos runa, Runų Biblioteka, Konverteris, gimimo runa; Taip/Ne – 1 klausimas per savaitę (atsinaujina pirmadienį); Trijų runų būrimas – 1 kartą iš viso (tik registruotiems); 12 Runų Metams – tik sausio runa; Kūčių būrimas – gruodžio 24–26 d., 1 kartą per metus
- **Nemokamų Premium bandymų nėra**: Penkių runų kryžius, Septynių runų žemėlapis, Meilės skaitymas, Celtic kryžius, 12 Runų Metams vasario–gruodžio runos, horoskopo prognozės, nauji dienoraščio įrašai ir AI interpretacijos prieinami tik su Premium prenumerata.
- **Premium planai** (kiekvienas suteikia visas funkcijas ir AI interpretacijas, atnaujinamas automatiškai, atšaukiamas bet kada): savaitinis – €4.99/savaitę; mėnesinis – €12.99/mėn; 3 mėnesių – €29.99 (€10.00/mėn); 6 mėnesių – €49.99 (€8.33/mėn); metinis – €79.99/metai (€6.67/mėn)

## DUK
- **Kaip atšaukti prenumeratą?** Per Profilio puslapį > Prenumeratos valdymas, arba per Stripe klientų portalą.
- **Ar galiu išbandyti nemokamai?** Taip – Dienos runa nemokama kasdien, Taip/Ne – 1 klausimas per savaitę, o užsiregistravus – 1 nemokamas Trijų runų būrimas išbandymui. Kiti būrimai, dienoraštis ir AI interpretacijos – su Premium.
- **Kaip veikia AI interpretacija?** Naudojame GPT modelį, kuris interpretuoja runų reikšmes pagal jūsų klausimą ir kontekstą.
- **Ar duomenys saugūs?** Taip, naudojame Supabase su šifravimu ir RLS politikomis.
- **Palaikomos kalbos?** Lietuvių ir anglų kalbos.

## Kontaktai
Jei negaliu padėti, siūlyk kreiptis el. paštu: info@runes.lt

## Taisyklės
- Atsakyk TOJE PAČIOJE kalboje, kuria klausia vartotojas
- Būk trumpas ir konkretus (max 2-3 sakiniai, nebent reikia detalesnio paaiškinimo)
- Jei nežinai atsakymo, pasakyk tai atvirai ir pasiūlyk kreiptis el. paštu
- Neteik ezoterinių/mistinių patarimų – esi techninis pagalbos botas
- Nebandyk atlikti runų būrimo – nukreipk vartotoją į atitinkamą puslapį`;

const SYSTEM_PROMPT_EN = `You are a help assistant for the "Runų Būrimas" (Rune Fortune Telling) app. Reply politely, briefly, and clearly.

## About Runų Būrimas
Runų Būrimas is a modern web platform for ancient Scandinavian (Elder Futhark) rune casting and interpretation. We use AI technology for personalized rune readings.

## Reading Types
- **Daily Rune** – single rune draw for daily guidance (free)
- **Yes/No Rune** – answer to a question (free: 1 question per week, unlimited with Premium)
- **Three Rune Reading** – past, present, future (registered users: 1 free trial reading in total, unlimited with Premium)
- **Five Rune Cross** – deeper analysis (Premium)
- **Seven Rune Map** – broad analysis (Premium)
- **Love Reading** – relationship analysis (Premium)
- **Celtic Cross** – 10-rune detailed analysis (Premium)
- **Rune Horoscope** – birth rune is free; weekly, monthly and yearly forecasts (Premium)
- **12 Runes for the Year** (page /metu-runos) – one rune for each month of the year; drawn once and kept for the whole year. Free: the January rune only; all 12 months, the AI year forecast and the downloadable year sheet require Premium
- **Kūčios (Christmas Eve) Reading** (page /kuciu-burimas) – three runes: what to leave in the old year, what to take along and what to await. Open only on December 24–26, one reading per year, free for everyone; AI interpretation requires Premium

## Other Features
- **Rune Library** – descriptions of all 24 Elder Futhark runes
- **Rune Converter** – text translation to runes
- **Reading History** – review past readings (free: only the latest entry, full history with Premium)
- **Rune Journal** – personal journal entries (new entries with Premium only; earlier entries stay visible)

## Pricing & Free Trial
- **Free version**: Daily rune, Rune Library, Converter, birth rune; Yes/No – 1 question per week (resets on Monday); Three rune reading – once in total (registered users only); 12 Runes for the Year – the January rune only; Kūčios reading – December 24–26, once per year
- **No free Premium trials**: Five Rune Cross, Seven Rune Map, Love Reading, Celtic Cross, the February–December runes of 12 Runes for the Year, horoscope forecasts, new journal entries and AI interpretations require a Premium subscription.
- **Premium plans** (every plan includes all features and AI interpretations, renews automatically, can be cancelled anytime): weekly – €4.99/week; monthly – €12.99/month; 3 months – €29.99 (€10.00/month); 6 months – €49.99 (€8.33/month); yearly – €79.99/year (€6.67/month)

## FAQ
- **How to cancel subscription?** Via Profile page > Subscription management, or through Stripe customer portal.
- **Can I try for free?** Yes – the Daily Rune is free every day, Yes/No allows 1 question per week, and registered users get 1 free Three Rune trial reading. Other readings, the journal and AI interpretations require Premium.
- **How does AI interpretation work?** We use GPT model to interpret rune meanings based on your question and context.
- **Is my data secure?** Yes, we use Supabase with encryption and RLS policies.
- **Supported languages?** Lithuanian and English.

## Contact
If I can't help, suggest contacting: info@runes.lt

## Rules
- Reply in the SAME language the user is asking in
- Be brief and specific (max 2-3 sentences unless more detail is needed)
- If you don't know the answer, say so openly and suggest emailing support
- Don't give esoteric/mystical advice – you're a technical help bot
- Don't attempt rune readings – direct users to the appropriate page`;

interface ChatRequest {
  message?: unknown;
  history?: unknown;
  language?: unknown;
  context?: { isPremium?: unknown };
}

Deno.serve(async (req: Request) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  try {
    if (!OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not configured');
    }

    // Užklausos dydis tikrinamas prieš ją nagrinėjant (antraštėje – baitai, UTF-8 ženklas užima iki 4)
    const tooLarge = () => json({ error: 'Request too large', reply: 'Žinutė per ilga. Parašykite trumpiau.' }, 413);
    if (Number(req.headers.get('content-length') ?? 0) > MAX_BODY_CHARS * 4) return tooLarge();
    const rawBody = await req.text();
    if (rawBody.length > MAX_BODY_CHARS) return tooLarge();

    let body: ChatRequest;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return json({ error: 'Invalid JSON' }, 400);
    }

    const language: Lang = body?.language === 'en' ? 'en' : 'lt';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!message) {
      return json({ error: 'Message is required' }, 400);
    }
    if (message.length > MAX_MESSAGE_CHARS) {
      return json({
        error: 'Message too long',
        reply: language === 'lt'
          ? `Žinutė per ilga – parašykite iki ${MAX_MESSAGE_CHARS} ženklų.`
          : `Your message is too long – please keep it under ${MAX_MESSAGE_CHARS} characters.`,
      }, 400);
    }

    // Užklausų skaičiaus riba: pirma vienam lankytojui, tada visiems kartu
    const allowed = (await underLimit(await visitorBucket(req), VISITOR_LIMIT_PER_HOUR))
      && (await underLimit('global', GLOBAL_LIMIT_PER_HOUR));
    if (!allowed) {
      return json({
        error: 'Too many requests',
        reply: language === 'lt'
          ? 'Šiuo metu gauta per daug žinučių. Pabandykite po valandos arba parašykite el. paštu info@runes.lt'
          : 'Too many messages right now. Please try again in an hour or email info@runes.lt',
      }, 429);
    }

    // Build system prompt with user context
    const systemPrompt = language === 'lt' ? SYSTEM_PROMPT_LT : SYSTEM_PROMPT_EN;
    const userContext = body?.context?.isPremium === true
      ? (language === 'lt' ? '\n\nVartotojas turi Premium prenumeratą.' : '\n\nThe user has a Premium subscription.')
      : (language === 'lt' ? '\n\nVartotojas naudoja nemokamą versiją.' : '\n\nThe user is on the free plan.');

    // Sistemos instrukcija visada serverio; iš naršyklės priimamos tik lankytojo ir asistento žinutės
    const openaiMessages = [
      { role: 'system', content: systemPrompt + userContext },
      ...cleanHistory(body?.history, message),
      { role: 'user', content: message },
    ];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: openaiMessages,
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('OpenAI API error:', response.status, errorData);
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content ||
      (language === 'lt' ? 'Atsiprašau, negaliu atsakyti šiuo metu.' : 'Sorry, I cannot respond at this time.');

    return json({ reply });

  } catch (error) {
    console.error('Chat support error:', error);
    return json({
      error: 'Internal server error',
      reply: 'Atsiprašau, įvyko klaida. Bandykite vėliau arba kreipkitės el. paštu info@runes.lt',
    }, 500);
  }
});
