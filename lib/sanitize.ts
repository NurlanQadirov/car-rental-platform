/**
 * HTML təmizləyicisi (allow-list əsaslı) və URL yoxlayıcıları.
 *
 * Bloq mətni admin paneldə HTML kimi yazılır və saytda
 * `dangerouslySetInnerHTML` ilə göstərilir. Admin hesabı ələ keçirilərsə
 * (və ya gələcəkdə başqa redaktor əlavə olunarsa) bu, saxlanılan XSS
 * deməkdir. Ona görə mətn BAZAYA YAZILMAZDAN ƏVVƏL təmizlənir.
 *
 * VACİB: `class` atributu qorunur — bloq dizaynı Tailwind siniflərinə
 * söykənir, onları silmək saytın görünüşünü dəyişərdi.
 *
 * Xarici kitabxana tələb etmir (yeni asılılıq əlavə olunmur).
 */

/** İcazə verilən teqlər — mətn formatlaması üçün kifayət edir. */
const ALLOWED_TAGS = new Set([
  "p", "br", "hr", "span", "div",
  "h1", "h2", "h3", "h4", "h5", "h6",
  "strong", "b", "em", "i", "u", "s", "mark", "small", "sub", "sup",
  "ul", "ol", "li", "blockquote", "pre", "code",
  "a", "img", "figure", "figcaption",
  "table", "thead", "tbody", "tfoot", "tr", "th", "td", "caption",
]);

/** Məzmunu ilə birlikdə tamamilə silinən teqlər. */
const STRIPPED_WITH_CONTENT = [
  "script", "style", "iframe", "object", "embed", "noscript",
  "template", "svg", "math", "form", "input", "button", "select",
  "textarea", "link", "meta", "base", "frame", "frameset", "applet",
];

/** Hər teq üçün icazəli atributlar. */
const GLOBAL_ATTRS = new Set(["class", "id", "title", "dir", "lang"]);
const TAG_ATTRS: Record<string, Set<string>> = {
  a: new Set(["href", "target", "rel"]),
  img: new Set(["src", "alt", "width", "height", "loading", "decoding"]),
  td: new Set(["colspan", "rowspan"]),
  th: new Set(["colspan", "rowspan", "scope"]),
  ol: new Set(["start", "type"]),
};

/** Boş (self-closing) teqlər. */
const VOID_TAGS = new Set(["br", "hr", "img"]);

const DANGEROUS_SCHEME = /^\s*(javascript|vbscript|data|file|blob)\s*:/i;

/* ------------------------------- URL-lər ---------------------------------- */

/**
 * Link üçün təhlükəsizdirmi?
 * `javascript:`, `data:` və s. sxemlər rədd edilir.
 * Nisbi yollar ("/uploads/a.jpg", "#bolme") qəbul olunur.
 */
export function isSafeUrl(value: string): boolean {
  const url = value.trim();
  if (url === "") return false;

  // HTML entity ilə gizlədilmiş sxemlər (məs. "java&#115;cript:") bloklanır.
  if (/&#|&\w+;/.test(url) && /script/i.test(url)) return false;
  if (DANGEROUS_SCHEME.test(url)) return false;

  // Protokolsuz mütləq URL ("//evil.com") qəbul edilmir.
  // DİQQƏT: bu yoxlama "/" yoxlamasından ƏVVƏL olmalıdır.
  if (url.startsWith("//")) return false;

  // Nisbi yol / lövbər / sorğu
  if (url.startsWith("/") || url.startsWith("#") || url.startsWith("?")) return true;

  if (/^(https?|mailto|tel):/i.test(url)) return true;

  // Sxemsiz mətn (məs. "example.com") — link kimi qəbul etmirik.
  return !url.includes(":");
}

/** Yalnız http(s) URL və ya saytdaxili "/..." yol. Formalardakı link sahələri üçün. */
export function isSafeHttpUrl(value: string): boolean {
  const url = value.trim();
  if (url === "") return true; // boş = "təyin edilməyib"
  if (DANGEROUS_SCHEME.test(url)) return false;
  if (url.startsWith("//")) return false;
  if (url.startsWith("/")) return true;

  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/** Şəkil sahəsi: saytdaxili yol və ya http(s) URL. */
export function isSafeImageValue(value: string): boolean {
  const url = value.trim();
  if (url === "") return true;
  if (DANGEROUS_SCHEME.test(url)) return false;
  return isSafeHttpUrl(url);
}

/* ------------------------------ HTML təmizliyi ----------------------------- */

/** Atribut dəyərini təhlükəsiz şəkildə sitatlayır. */
function quoteAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function parseAttributes(raw: string): Array<[string, string]> {
  const result: Array<[string, string]> = [];
  const pattern =
    /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*("[^"]*"|'[^']*'|[^\s"'>]+))?/g;

  let match: RegExpExecArray | null;
  while ((match = pattern.exec(raw)) !== null) {
    const name = match[1].toLowerCase();
    let value = match[2] ?? "";
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    result.push([name, value]);
  }

  return result;
}

/**
 * HTML-i allow-list əsasında təmizləyir.
 * İcazəsiz teqlər silinir, mətn məzmunu isə saxlanılır.
 */
export function sanitizeHtml(input: string): string {
  if (!input) return "";

  let html = input;

  // 1) Şərhlər (şərtli şərhlər skript icra edə bilər).
  html = html.replace(/<!--[\s\S]*?-->/g, "");

  // 2) Təhlükəli teqlər — məzmunu ilə birlikdə silinir.
  for (const tag of STRIPPED_WITH_CONTENT) {
    html = html.replace(new RegExp(`<${tag}\\b[\\s\\S]*?<\\/${tag}\\s*>`, "gi"), "");
    // Bağlanmayan variant.
    html = html.replace(new RegExp(`<\\/?${tag}\\b[^>]*>`, "gi"), "");
  }

  // 3) Qalan teqləri yenidən qururuq.
  const openStack: string[] = [];

  let output = html.replace(
    /<\/?([a-zA-Z][a-zA-Z0-9]*)((?:\s+[^>]*)?)\/?>/g,
    (full: string, rawName: string, rawAttrs: string) => {
      const name = rawName.toLowerCase();
      const isClosing = full.startsWith("</");

      if (!ALLOWED_TAGS.has(name)) return "";

      if (isClosing) {
        const index = openStack.lastIndexOf(name);
        if (index === -1) return "";
        openStack.splice(index, 1);
        return `</${name}>`;
      }

      const allowed = TAG_ATTRS[name];
      const attrs: string[] = [];

      for (const [attrName, attrValue] of parseAttributes(rawAttrs)) {
        // Bütün hadisə tutucuları (onclick, onerror...) qadağandır.
        if (attrName.startsWith("on")) continue;
        // `style` CSS ilə hücum vektoru ola bilər (expression, url(javascript:)).
        if (attrName === "style") continue;
        if (attrName.startsWith("data-") || attrName.startsWith("xmlns")) continue;

        const isGlobal = GLOBAL_ATTRS.has(attrName);
        const isTagSpecific = allowed?.has(attrName) ?? false;
        if (!isGlobal && !isTagSpecific) continue;

        if (attrName === "href" || attrName === "src") {
          if (!isSafeUrl(attrValue)) continue;
        }

        if (attrName === "target") {
          // Yalnız _blank icazəlidir və mütləq rel ilə birlikdə.
          if (attrValue !== "_blank") continue;
        }

        attrs.push(`${attrName}="${quoteAttr(attrValue)}"`);
      }

      // Xarici linklərdə tabnabbing qorunması.
      if (name === "a") {
        const hasBlank = attrs.some((a) => a.startsWith('target="_blank"'));
        if (hasBlank) {
          const relIndex = attrs.findIndex((a) => a.startsWith('rel="'));
          if (relIndex >= 0) attrs.splice(relIndex, 1);
          attrs.push('rel="noopener noreferrer"');
        }
      }

      const attrString = attrs.length > 0 ? ` ${attrs.join(" ")}` : "";

      if (VOID_TAGS.has(name)) return `<${name}${attrString} />`;

      openStack.push(name);
      return `<${name}${attrString}>`;
    }
  );

  // 4) Bağlanmamış teqləri bağla — səhifə strukturu pozulmasın.
  while (openStack.length > 0) {
    output += `</${openStack.pop()}>`;
  }

  return output;
}

/** Mətn sahələri üçün: bütün HTML silinir, yalnız düz mətn qalır. */
export function stripTags(input: string): string {
  return input.replace(/<[^>]*>/g, "").trim();
}
