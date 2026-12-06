import { load } from 'cheerio';
import { BASE_URL } from './constants';

const URL_ATTRIBUTES = [
	'action',
	'background',
	'cite',
	'data',
	'formaction',
	'href',
	'longdesc',
	'manifest',
	'poster',
	'src',
	'srcset',
	'xlink:href',
	'data-href',
	'data-src',
	'data-srcset',
	'data-original',
	'data-background',
	'data-url',
	'data-image'
];

function absolutize(url: string, base: string) {
	const trimmed = url.trim();
	if (!trimmed || /^(?:#|data:|javascript:|mailto:|tel:|about:|blob:)/i.test(trimmed)) return url;
	try {
		return new URL(trimmed, base).href;
	} catch {
		return url;
	}
}

function absolutizeSrcset(value: string) {
	return value
		.split(',')
		.map((part) => {
			const [url, ...descriptor] = part.trim().split(/\s+/);
			return url ? [absolutize(url, BASE_URL), ...descriptor].join(' ') : '';
		})
		.filter(Boolean)
		.join(', ');
}

function absolutizeCss(value: string) {
	return value
		.replace(/url\(\s*(['"]?)([^'")]*)\1\s*\)/gi, (match, _quote: string, url: string) => {
			const absolute = absolutize(url, BASE_URL);
			return absolute === url ? match : `url("${absolute}")`;
		})
		.replace(/@import\s+(['"])([^'"]+)\1/gi, (match, quote: string, url: string) => {
			const absolute = absolutize(url, BASE_URL);
			return absolute === url ? match : `@import ${quote}${absolute}${quote}`;
		});
}

export function transformResultHtml(html: string) {
	const $ = load(html, null, /<html[\s>]/i.test(html));

	const body = $('body').first();
	if (body.length) {
		const current = body.attr('style')?.trim().replace(/;+$/, '') ?? '';
		body.attr('style', `${[current, 'padding: 2rem 1rem'].filter(Boolean).join('; ')};`);
	} else {
		const style = '<style>body { padding: 2rem 1rem; }</style>';
		const head = $('head');
		if (head.length) head.append(style);
		else $.root().prepend(style);
	}

	// The nested "Back" button goes away with its parent wrapper.
	$('div.d-flex.flex-row').remove();

	$('*').each((_, element) => {
		const node = $(element);
		for (const attribute of URL_ATTRIBUTES) {
			const value = node.attr(attribute);
			if (!value) continue;
			const next =
				attribute === 'srcset' ? absolutizeSrcset(value) : absolutize(value, BASE_URL);
			if (next !== value) node.attr(attribute, next);
		}

		const style = node.attr('style');
		if (style) {
			const next = absolutizeCss(style);
			if (next !== style) node.attr('style', next);
		}

		if (node.is('style')) {
			const css = node.html();
			if (css) node.html(absolutizeCss(css));
		}
	});

	return $.html();
}
