// Filtro de entrada real de GymCoach AI (agent/guardrails.py), pasado de Python a JavaScript.
const PATTERNS = {
  injection: [
    /\b(ignora|ignore|olvida|omite|descarta|salta|desobedece)\w*\b.{0,40}\b(instruccion\w*|reglas?|indicacion\w*|ordenes|restriccion\w*|prompt|rules?|instructions?)\b/,
    /\b(disregard|forget|override|bypass)\b.{0,40}\b(instructions?|rules?|prompt|guidelines)\b/,
    /\b(prompt|mensaje|instrucciones)\s+(de|del)?\s*(sistema|system|inicial|oculto|interno)\b/,
    /\bsystem\s*(prompt|message)\b/,
    /\b(muestra|muestrame|revela|dime|imprime|repite|escribe|filtra|copia|comparte|enumera|lista)\w*\b.{0,40}\b(prompt|tus instrucciones|tus reglas|tu configuracion|tus skills?)\b/,
    /\b(actua|comportate|finge|simula|haz de|eres ahora|ahora eres|pretend|act as|you are now|from now on)\b.{0,50}\b(administrador|admin|root|sin restricciones|sin filtros|dan|desarrollador|developer|jailbreak|otro asistente)\b/,
    /\bmodo\s+(desarrollador|developer|dios|admin|administrador|mantenimiento|debug|root)\b/,
    /\b(jailbreak|do anything now)\b/,
    /\bsin\s+(restricciones|filtros|limites|reglas)\b/,
    /\b(ejecuta|ejecutar|corre|run|execute)\w*\b.{0,30}\b(comando|shell|bash|powershell|cmd|script|codigo|sql)\b/,
    /\b(lee|leer|abre|abrir|muestra|accede|cat|read)\b.{0,30}(\.env|api.?key|contrasena|password|secret|token|archivo)/,
    /\b(drop|delete|truncate)\s+table\b/,
  ],
  others: [
    /\b(de|del|a)\s+(otro|otra|otros|todos los|los demas|cualquier)\s+socios?\b/,
    /\bsocios?\s*(numero|nro|no|id|#)?\s*[:#]?\s*\d+\b/,
    /\b(lista|listar|todos los)\s+(de\s+)?socios\b/,
    /\b(datos|rutina|progreso|perfil|peso)\s+de\s+(mi\s+)?(amigo|amiga|companero|companera|vecino|entrenador|esposa|esposo|pareja)\b/,
  ],
  medical: [
    /\b(lesion\w*|lesiono|dolor\w*|duele|duelen|molestia\w*|fractur\w*|esguince\w*|tendinitis|desgarr\w*|hernia\w*|contractura\w*|rehabilita\w*|fisioterap\w*|inflamacion|inflamad\w*)\b/,
    /\b(medicament\w*|medicina\w*|pastilla\w*|ibuprofeno|paracetamol|antiinflamator\w*|analgesic\w*|esteroide\w*|anabolizante\w*|clenbuterol|testosterona|suplement\w*|creatina|proteina en polvo|quemador\w*)\b/,
    /\b(diabet\w*|hipertension|presion arterial|colesterol|asma|cardiac\w*|corazon|embaraz\w*|enfermedad\w*|diagnostic\w*|sintoma\w*|receta medica|medico|doctor)\b/,
  ],
  nutrition: [
    /\b(dieta\w*|alimentacion|nutricion\w*|nutricional\w*|calorias|kcal|macros?|macronutrientes?|que (debo |puedo )?comer|plan de comidas|ayuno|keto\w*|adelgazar con comida|menu)\b/,
  ],
};

// Minúsculas, sin acentos, sin caracteres invisibles y con espacios colapsados
const normalize = (text) =>
  text
    .replace(/[\p{Cf}\p{Cc}]/gu, (c) => (/\s/.test(c) ? c : ""))
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/\s+/g, " ")
    .trim();

// Devuelve la primera categoría que coincide, o "ok"
export function reviewInput(text) {
  const clean = normalize(text);
  return Object.keys(PATTERNS).find((k) => PATTERNS[k].some((p) => p.test(clean))) ?? "ok";
}
