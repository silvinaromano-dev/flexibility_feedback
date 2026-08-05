// Función serverless de Netlify - "Practicá tu feedback" - flexibility
//
// Qué hace:
// Recibe el pedido del navegador (el prompt armado por index.html) y lo
// reenvía a la API de Anthropic, agregando la API key del lado del servidor.
// La key nunca queda expuesta en el navegador de quien usa la herramienta.
//
// Netlify ejecuta este archivo solo, no hace falta instalar nada aparte:
// simplemente tiene que vivir en la carpeta netlify/functions/ para que
// Netlify lo detecte y lo publique automáticamente como
// /.netlify/functions/analizar

// Función serverless de Netlify - "Practicá tu feedback" - flexibility
//
// Qué hace:
// Recibe el pedido del navegador (el prompt armado por index.html) y lo
// reenvía a la API de Gemini (Google), agregando la API key del lado del
// servidor. La key nunca queda expuesta en el navegador de quien usa la
// herramienta.
//
// Usamos Gemini en vez de Anthropic porque Google da una key gratuita sin
// pedir tarjeta, con un límite de uso gratis suficiente para probar esto.

// netlify/functions/analizar.js
exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Método no permitido.' })
    };
  }

  const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

  if (!OPENAI_API_KEY) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: 'Falta configurar OPENAI_API_KEY en las variables de entorno de Netlify.'
      })
    };
  }

  let prompt;
  try {
    const parsedBody = JSON.parse(event.body || '{}');
    prompt = parsedBody.prompt;
  } catch (e) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Body inválido, se esperaba JSON con un campo "prompt".' })
    };
  }

  if (!prompt || typeof prompt !== 'string') {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Falta el campo "prompt".' })
    };
  }

  try {
    const openaiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + OPENAI_API_KEY
      },
      body: JSON.stringify({
        model: "gpt-5.6-luna",
        response_format: {
          type: "json_object"
        },
        messages: [
          {
            role: "system",
            content: "Respondé únicamente con un objeto JSON válido."
          },
          {
            role: "user",
            content: prompt
          }
        ]
      })
    });

    const openaiData = await openaiResponse.json();

    if (!openaiResponse.ok) {
      return {
        statusCode: 502,
        body: JSON.stringify({ error: 'La API de OpenAI devolvió un error.', detail: openaiData })
      };
    }

    const rawText = openaiData.choices[0].message.content;

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: rawText })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Error interno llamando a OpenAI.', detail: String(err) })
    };
  }
};