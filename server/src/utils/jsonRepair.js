/**
 * Attempts to repair truncated or malformed JSON by closing
 * unclosed brackets, braces, and string literals.
 */
export function repairJson(str) {
  let s = str.trim();

  // Remove trailing comma that would break parsing
  s = s.replace(/,\s*$/, "");

  const stack = [];
  let inString = false;
  let escape = false;

  for (const ch of s) {
    if (escape) { escape = false; continue; }
    if (ch === "\\" && inString) { escape = true; continue; }
    if (ch === '"') { inString = !inString; continue; }
    if (inString) continue;
    if (ch === "{") stack.push("}");
    else if (ch === "[") stack.push("]");
    else if (ch === "}" || ch === "]") stack.pop();
  }

  if (inString) s += '"';
  while (stack.length) s += stack.pop();

  return s;
}

/**
 * Strips markdown code fences and parses JSON with fallback repair.
 * Returns parsed object, or { _parseError: true, raw } on total failure.
 */
export function safeParseJson(raw) {
  const clean = raw
    .replace(/```json\n?/g, "")
    .replace(/```\n?/g, "")
    .trim();

  // Attempt 1 — clean direct parse
  try {
    return JSON.parse(clean);
  } catch (e1) {
    console.warn(`Direct JSON parse failed: ${e1.message}`);
  }

  // Attempt 2 — repair then parse
  try {
    return JSON.parse(repairJson(clean));
  } catch (e2) {
    console.warn(`Repair parse failed: ${e2.message}`);
  }

  // Attempt 3 — extract largest {...} block
  const match = clean.match(/\{[\s\S]*\}/);
  if (match) {
    try { return JSON.parse(match[0]); } catch {}
    try { return JSON.parse(repairJson(match[0])); } catch {}
  }

  // Total failure — return sentinel
  return { _parseError: true, raw: clean.slice(0, 500) };
}
