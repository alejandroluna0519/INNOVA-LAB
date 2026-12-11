import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyNewsTopic, parseRssFeedXml, stripHtml } from './rssParser.ts';

test('stripHtml removes tags and decodes Spanish and double-escaped entities', () => {
  const cleaned = stripHtml('<p>Innovaci&oacute;n &amp; tecnolog&iacute;a&amp;nbsp;&amp;nbsp;en Bogot&aacute;</p>');
  assert.equal(cleaned, 'Innovación & tecnología en Bogotá');
});

test('classifyNewsTopic maps keywords accurately', () => {
  assert.equal(classifyNewsTopic('Nuevas herramientas de inteligencia artificial para empresas'), 'Inteligencia artificial');
  assert.equal(classifyNewsTopic('El comercio electrónico crece en Colombia durante 2026'), 'Comercio electrónico');
  assert.equal(classifyNewsTopic('Campañas de mercadeo digital y branding para pymes'), 'Mercadeo');
});

test('parseRssFeedXml extracts valid items with Colombia origin and rejects invalid links', () => {
  const sampleXml = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
    <channel>
      <item>
        <title>Startups de Medellín impulsan la transformación digital - Portafolio</title>
        <link>https://www.portafolio.co/negocios/startups-medellin-2026</link>
        <pubDate>Wed, 09 Dec 2026 10:00:00 GMT</pubDate>
        <source>Portafolio</source>
        <description><![CDATA[<p>Empresas colombianas adoptan servicios en la nube y datos.</p>]]></description>
        <media:content url="https://www.portafolio.co/images/sample.jpg" />
      </item>
      <item>
        <title>Entrada inválida sin enlace seguro</title>
        <link>javascript:alert(1)</link>
        <pubDate>Wed, 09 Dec 2026 10:00:00 GMT</pubDate>
      </item>
    </channel>
  </rss>`;

  const items = parseRssFeedXml(sampleXml, {
    sourceName: 'Fuente Test',
    defaultOrigin: 'Internacional',
  });

  assert.equal(items.length, 1);
  assert.equal(items[0].title, 'Startups de Medellín impulsan la transformación digital');
  assert.equal(items[0].source, 'Portafolio');
  assert.equal(items[0].origin, 'Colombia');
  assert.equal(items[0].topic, 'Transformación digital');
  assert.equal(items[0].imageUrl, 'https://www.portafolio.co/images/sample.jpg');
});
