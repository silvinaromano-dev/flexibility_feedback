# Practicá tu feedback — flexibility (versión Netlify)

Esta carpeta trae la página + una "función" chiquita que hace de puente
seguro hacia la IA, para que funcione alojada en Netlify sin el error de
CORS que viste antes.

## Qué hay en la carpeta

```
netlify_functions_site/
├── index.html                    # La página que ve cada persona
├── netlify.toml                  # Le dice a Netlify dónde están las funciones
└── netlify/
    └── functions/
        └── analizar.js           # El "puente" que habla con la IA
```

## Pasos para publicarla

1. **Arrastrá esta carpeta completa** (no solo el index.html — la carpeta
   entera, con `netlify.toml` y `netlify/functions/` adentro) al recuadro de
   Netlify, igual que antes.

2. **Conseguí una API key gratis de Gemini (sin tarjeta):**
   - Entrá a **aistudio.google.com** con una cuenta de Google.
   - Buscá "Get API key" (usualmente en el menú de la izquierda o arriba).
   - Creá una key nueva — no te va a pedir tarjeta para el uso gratuito.
   - Copiá la key (un texto largo).

3. En el panel de tu sitio en Netlify, entrá a:
   **Configuración del proyecto → Environment variables** y agregá:
   - Nombre: `GEMINI_API_KEY`
   - Valor: la key que copiaste de Google AI Studio

4. Después de guardar la variable, hacé un **"Redeploy"** del sitio (sección
   de Deploys) — Netlify necesita volver a armar el sitio para que la
   función tome la nueva variable.

5. Probá la URL pública que te dio Netlify. El botón "Revisar mi feedback"
   ahora debería funcionar.

## Sobre el límite gratuito de Gemini

Es gratis, pero no es ilimitado: tiene un límite de pedidos por minuto y por
día. Para probar la herramienta entre pocas personas no debería ser
problema. Si en algún momento la usan las 65 personas de la empresa a la
vez, puede que se necesite pasar a un plan pago de Google — pero para
llegar a esa etapa, primero hay que validar que la herramienta funciona y
que a la gente le sirve.

## Si algo no funciona

No pude probar este flujo yo mismo dentro de Netlify — armé todo en base a
cómo funciona documentadamente, pero la interfaz real puede tener alguna
diferencia. Si al arrastrar la carpeta no aparece la función, o el botón de
"Revisar mi feedback" sigue fallando después de configurar la key, mandale
una captura del error a quien te ayudó a armar esto para ajustarlo.

## Nota para Compliance / IT Security

Esta herramienta manda a un proveedor externo (Google, vía la API de
Gemini) el texto que cada persona escribe como ejercicio de feedback. Antes
de habilitarla para toda la empresa, vale la pena que Ariel Presta la
revise en el marco de la Política de Uso de AI — entre otras cosas porque
es un proveedor de IA distinto de los que ya están aprobados
(Claude Team, Gemini web de Workspace, GitHub Copilot), ya que esto usa la
API de Gemini directamente, no la versión de Workspace.
