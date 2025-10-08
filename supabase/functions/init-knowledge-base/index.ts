import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// MEVOS knowledge content from the presentation PDF
const MEVOS_CONTENT = `Mission Évangélique La Voie du Salut (MEVOS)

Présentation:
Mission Évangélique La Voie du Salut (MEVOS) est une communauté chrétienne centrée sur Jésus Christ. Notre appel est d'annoncer l'Évangile avec clarté, de prier pour la délivrance et la restauration, et de servir notre prochain avec un amour concret. Il y a une place pour vous ici.

Vision et mission:
Nous désirons voir des vies sauvées, guéries et affermies dans la foi. Nous marchons dans la vérité de la Parole, la puissance de la prière et le service fraternel pour l'édification de l'Église et le salut des nations.

Buts et fondements bibliques:
- Le salut des âmes par la vérité de l'Évangile (Jean 3:16)
- La délivrance et la restauration des âmes (Ésaïe 61:1-4)
- L'annonce de la Bonne Nouvelle par le social, une foi qui agit dans l'amour (Jacques 2:14-22)
- L'intercession en faveur des nations, pour abattre et planter selon la volonté de Dieu (Jérémie 1:10)

Axes d'action:
- Culte dominical et études bibliques
- Prières d'intercession et accompagnement pastoral
- Visites et soutien social aux personnes vulnérables
- Encadrement des jeunes et des familles
- Évangélisation et missions locales
Chaque rencontre est une occasion d'écouter la Parole, de prier ensemble et de grandir en Christ.

Équipe et services:
Le leadership pastoral et les responsables de ministères servent avec humilité. Musique, intercession, accueil, jeunesse, action sociale et formation biblique œuvrent de concert pour l'édification commune. Notre organisation privilégie la proximité, l'écoute et l'excellence au service de Dieu.

Coordonnées:
Téléphone : 07 47 88 22 43 / 01 41 63 49 93
WhatsApp : 07 47 88 22 43
Lien direct : https://wa.me/2250747882243?text=Bonjour%2C%20je%20souhaite%20plus%20d%27informations
Email : mevosmission@gmail.com

Message d'accueil:
Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos. (Matthieu 11:28)`;

// Split content into chunks
function chunkText(text: string, maxChunkSize = 500): string[] {
  const paragraphs = text.split('\n\n').filter(p => p.trim());
  const chunks: string[] = [];
  let currentChunk = '';

  for (const para of paragraphs) {
    if ((currentChunk + para).length > maxChunkSize && currentChunk) {
      chunks.push(currentChunk.trim());
      currentChunk = para;
    } else {
      currentChunk += (currentChunk ? '\n\n' : '') + para;
    }
  }
  
  if (currentChunk) {
    chunks.push(currentChunk.trim());
  }
  
  return chunks;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    const SUPABASE_URL = Deno.env.get('SUPABASE_URL');
    const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!LOVABLE_API_KEY || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error('Missing required environment variables');
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // Check if knowledge base is already initialized
    const { count } = await supabase
      .from('knowledge_base')
      .select('*', { count: 'exact', head: true });

    if (count && count > 0) {
      return new Response(
        JSON.stringify({ message: 'Knowledge base already initialized', count }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Chunk the content
    const chunks = chunkText(MEVOS_CONTENT);
    console.log(`Created ${chunks.length} chunks from MEVOS content`);

    // Generate embeddings for each chunk
    const embeddings = await Promise.all(
      chunks.map(async (chunk) => {
        const response = await fetch('https://ai.gateway.lovable.dev/v1/embeddings', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${LOVABLE_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'text-embedding-3-small',
            input: chunk,
          }),
        });

        if (!response.ok) {
          throw new Error(`Embedding API error: ${response.status}`);
        }

        const data = await response.json();
        return data.data[0].embedding;
      })
    );

    // Insert chunks with embeddings into database
    const records = chunks.map((chunk, i) => ({
      content: chunk,
      embedding: embeddings[i],
      metadata: { source: 'MEVOS_Presentation.pdf', chunk_index: i }
    }));

    const { error: insertError } = await supabase
      .from('knowledge_base')
      .insert(records);

    if (insertError) {
      throw insertError;
    }

    console.log(`Successfully initialized knowledge base with ${chunks.length} chunks`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Knowledge base initialized successfully',
        chunks_count: chunks.length 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in init-knowledge-base:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});