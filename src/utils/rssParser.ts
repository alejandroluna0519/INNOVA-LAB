import type { NewsItem, NewsOrigin, NewsTopic } from '../types/innova.ts';

const HTML_ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&nbsp;': ' ',
  '&aacute;': 'á',
  '&eacute;': 'é',
  '&iacute;': 'í',
  '&oacute;': 'ó',
  '&uacute;': 'ú',
  '&ntilde;': 'ñ',
  '&Aacute;': 'Á',
  '&Eacute;': 'É',
  '&Iacute;': 'Í',
  '&Oacute;': 'Ó',
  '&Uacute;': 'Ú',
  '&Ntilde;': 'Ñ',
  '&iquest;': '¿',
  '&iexcl;': '¡',
  '&laquo;': '«',
  '&raquo;': '»',
  '&mdash;': '—',
  '&ndash;': '–',
};

export function decodeHtmlEntities(input: string): string {
  const decodeOnce = (str: string) =>
    str
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
      .replace(/&#(\d+);/g, (_, dec) => {
        const code = Number(dec);
        return Number.isFinite(code) ? String.fromCodePoint(code) : '';
      })
      .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
        const code = parseInt(hex, 16);
        return Number.isFinite(code) ? String.fromCodePoint(code) : '';
      })
      .replace(/&[a-zA-Z0-9#]+;/g, (match) => HTML_ENTITIES[match] ?? match);

  return decodeOnce(decodeOnce(input));
}

export function stripHtml(raw: string): string {
  const decoded = decodeHtmlEntities(raw);
  return decodeHtmlEntities(
    decoded
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  ).replace(/\s+/g, ' ').trim();
}

export function extractTagValue(block: string, tagName: string): string {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i');
  const match = block.match(regex);
  return match ? match[1].trim() : '';
}

export function extractImageFromBlock(block: string, rawDescription: string): string | undefined {
  const mediaMatch = block.match(/<media:(?:content|thumbnail)[^>]+url=["']([^"']+)["']/i);
  if (mediaMatch && isSafeHttpUrl(mediaMatch[1])) {
    return mediaMatch[1];
  }

  const enclosureMatch = block.match(/<enclosure[^>]+url=["']([^"']+)["'][^>]*type=["']image\/[^"']+["']/i)
    ?? block.match(/<enclosure[^>]+type=["']image\/[^"']+["'][^>]+url=["']([^"']+)["']/i);
  if (enclosureMatch && isSafeHttpUrl(enclosureMatch[1])) {
    return enclosureMatch[1];
  }

  const imgMatch = decodeHtmlEntities(rawDescription).match(/<img[^>]+src=["']([^"']+)["']/i);
  if (imgMatch && isSafeHttpUrl(imgMatch[1])) {
    return imgMatch[1];
  }

  return undefined;
}

export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function classifyNewsTopic(text: string): NewsTopic {
  const lower = text.toLowerCase();

  if (/(inteligencia artificial|\bia\b|\bai\b|chatgpt|gemini|openai|llm|machine learning|automatizaci)/.test(lower)) {
    return 'Inteligencia artificial';
  }
  if (/(comercio electr|e-commerce|ecommerce|tienda online|marketplace|compras digitales|pagos digitales)/.test(lower)) {
    return 'Comercio electrónico';
  }
  if (/(consumidor|cliente|audiencia|experiencia de usuario|h[áa]bitos de compra|tendencias de consumo)/.test(lower)) {
    return 'Comportamiento del consumidor';
  }
  if (/(mercadeo|marketing|publicidad|marca|branding|ventas|campa[ñn]a)/.test(lower)) {
    return 'Mercadeo';
  }
  if (/(transformaci[óo]n digital|nube|cloud|ciberseguridad|software|digitalizaci[óo]n)/.test(lower)) {
    return 'Transformación digital';
  }
  if (/(emprendimiento|startup|emprendedor|pyme|financiaci[óo]n|capital semilla|aceleradora)/.test(lower)) {
    return 'Emprendimiento';
  }
  if (/(innovaci[óo]n|patente|investigaci[óo]n|desarrollo|ciencia|biotecnolog|rob[óo]tica|tecnolog)/.test(lower)) {
    return 'Innovación';
  }
  return 'Gestión empresarial';
}

export function detectOrigin(defaultOrigin: NewsOrigin, text: string, sourceName: string): NewsOrigin {
  const combined = `${text} ${sourceName}`.toLowerCase();
  if (/(colombia|bogot[áa]|medell[íi]n|cali|barranquilla|portafolio|la rep[úu]blica|el tiempo|dinero|semana|colombiano)/.test(combined)) {
    return 'Colombia';
  }
  return defaultOrigin;
}

export function parseRssFeedXml(
  xml: string,
  feedMeta: { sourceName: string; defaultOrigin: NewsOrigin; maxItems?: number }
): NewsItem[] {
  const maxItems = feedMeta.maxItems ?? 12;
  const items: NewsItem[] = [];

  const rssItemMatches = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)];
  const atomEntryMatches = rssItemMatches.length === 0
    ? [...xml.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi)]
    : [];

  const blocks = rssItemMatches.length > 0
    ? rssItemMatches.map((m) => ({ type: 'rss' as const, body: m[1] }))
    : atomEntryMatches.map((m) => ({ type: 'atom' as const, body: m[1] }));

  for (const block of blocks) {
    if (items.length >= maxItems) break;

    const rawTitle = extractTagValue(block.body, 'title');
    let title = stripHtml(rawTitle);

    let link = '';
    if (block.type === 'rss') {
      link = stripHtml(extractTagValue(block.body, 'link'));
    } else {
      const atomLinkMatch = block.body.match(/<link[^>]+href=["']([^"']+)["']/i);
      link = atomLinkMatch ? decodeHtmlEntities(atomLinkMatch[1]).trim() : stripHtml(extractTagValue(block.body, 'link'));
    }

    if (!title || !isSafeHttpUrl(link)) {
      continue;
    }

    // Google News titles often append " - Source Name"
    let source = feedMeta.sourceName;
    const rssSourceTag = stripHtml(extractTagValue(block.body, 'source'));
    if (rssSourceTag) {
      source = rssSourceTag;
      if (title.endsWith(` - ${rssSourceTag}`)) {
        title = title.slice(0, -(` - ${rssSourceTag}`.length)).trim();
      }
    }

    const rawDate =
      extractTagValue(block.body, 'pubDate') ||
      extractTagValue(block.body, 'published') ||
      extractTagValue(block.body, 'updated');
    const parsedTime = rawDate ? Date.parse(stripHtml(rawDate)) : NaN;
    if (!Number.isFinite(parsedTime)) {
      continue;
    }

    const rawDesc =
      extractTagValue(block.body, 'description') ||
      extractTagValue(block.body, 'summary') ||
      extractTagValue(block.body, 'content:encoded') ||
      extractTagValue(block.body, 'content');

    let summary = stripHtml(rawDesc);
    const cleanedTitleForCompare = title.toLowerCase();
    const cleanedSummaryCompare = summary.toLowerCase();
    if (
      !summary ||
      cleanedSummaryCompare === cleanedTitleForCompare ||
      (cleanedSummaryCompare.startsWith(cleanedTitleForCompare) &&
        summary.length <= title.length + source.length + 12)
    ) {
      summary = `Nota verificada de ${source}. Abre el enlace original para consultar el informe completo.`;
    } else if (summary.length > 220) {
      summary = `${summary.slice(0, 217).trim()}...`;
    }

    const imageUrl = extractImageFromBlock(block.body, rawDesc);
    const topic = classifyNewsTopic(`${title} ${summary}`);
    const origin = detectOrigin(feedMeta.defaultOrigin, `${title} ${summary}`, source);

    items.push({
      id: `${source.toLowerCase().replace(/[^a-z0-9]/g, '')}-${parsedTime}-${items.length}`,
      title,
      link,
      pubDate: new Date(parsedTime).toISOString(),
      timestamp: parsedTime,
      source,
      origin,
      topic,
      summary,
      imageUrl,
    });
  }

  return items;
}
