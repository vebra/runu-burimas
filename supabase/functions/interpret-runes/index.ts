import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

// API Key
const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY') ?? '';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface RuneData {
  name: string;
  symbol: string;
  meaning: string;
  reversed_meaning?: string;
  orientation: 'upright' | 'reversed';
  position: string;
}

interface InterpretRequest {
  runes: RuneData[];
  question?: string;
  spread_type: 'daily' | 'three_rune' | 'five_rune' | 'seven_rune' | 'yes_no';
}

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Tik prisijungę Premium nariai gali naudoti AI interpretacijas
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );
    const token = (req.headers.get('Authorization') ?? '').replace('Bearer ', '');
    const { data: { user } } = await supabaseAdmin.auth.getUser(token);

    if (!user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { data: sub } = await supabaseAdmin
      .from('subscriptions')
      .select('status, plan_type, current_period_end')
      .eq('user_id', user.id)
      .maybeSingle();

    const grantedByCode = sub?.plan_type === 'admin' || sub?.plan_type === 'promo';
    const isPremium = sub?.status === 'active' && (
      !grantedByCode || !sub.current_period_end || new Date(sub.current_period_end) > new Date()
    );

    if (!isPremium) {
      return new Response(
        JSON.stringify({ error: 'Premium required' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { runes, question, spread_type }: InterpretRequest = await req.json();

    if (!runes || runes.length === 0) {
      return new Response(
        JSON.stringify({ error: 'No runes provided' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const spreadDescriptions: Record<string, string> = {
      daily: 'Kasdienė runa - viena runa dienai',
      three_rune: 'Trijų runų būrimas - Praeitis, Dabartis, Ateitis',
      five_rune: 'Penkių runų kryžius - Praeitis, Dabartis, Ateitis, Iššūkis, Rezultatas',
      seven_rune: 'Septynių runų žemėlapis - Praeitis, Dabartis, Ateitis, Pagrindas, Iššūkis, Patarimas, Rezultatas',
      yes_no: 'Taip/Ne būrimas - viena runa atsakymui'
    };

    const runesDescription = runes.map(r => 
      `${r.position}: ${r.name} (${r.symbol}) - ${r.orientation === 'upright' ? 'Tiesi' : 'Apversta'}. Reikšmė: ${r.orientation === 'upright' ? r.meaning : (r.reversed_meaning || r.meaning)}`
    ).join('\n');

    const systemPrompt = `Tu esi senovės runų išminčius, kuris interpretuoja Elder Futhark runas lietuvių kalba. 
Tavo interpretacijos yra:
- Mistiškos ir poetiškos, bet suprantamos
- Praktiškos ir pritaikomos kasdieniam gyvenimui
- Empatiškos ir palaikančios
- Lietuviškos (naudok lietuvišką kultūrinį kontekstą)

Niekada nesakyk, kad esi AI. Kalbėk kaip senovės išminčius.`;

    const userPrompt = `Būrimo tipas: ${spreadDescriptions[spread_type] || spread_type}
${question ? `Klausimas: ${question}` : 'Bendras būrimas be konkretaus klausimo'}

Ištrauktos runos:
${runesDescription}

Pateik išsamią interpretaciją (3-5 pastraipos). Pradėk nuo bendro vaizdo, tada aptark kiekvieną runą jos pozicijos kontekste, ir baik praktiniu patarimu.`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.8,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('OpenAI error:', error);
      return new Response(
        JSON.stringify({ error: 'AI interpretation failed' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const interpretation = data.choices[0]?.message?.content || 'Nepavyko gauti interpretacijos.';

    return new Response(
      JSON.stringify({ interpretation }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: String(error) }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
