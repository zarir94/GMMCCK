import { EXAMS } from './constants';

export function escapeHtml(value: string) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

export function htmlResponse(body: string, status = 200) {
	return new Response(body, {
		status,
		headers: {
			'content-type': 'text/html; charset=utf-8',
			'cache-control': 'no-store'
		}
	});
}

function page(title: string, body: string) {
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>
	:root { color-scheme: dark; }
	* { box-sizing: border-box; }
	body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px;
		font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; background: #0e1014; color: #e7e9ed; }
	main { width: min(100%, 440px); padding: 28px; border: 1px solid #2a2e37; border-radius: 14px;
		background: #16191f; box-shadow: 0 20px 50px rgb(0 0 0 / 0.35); }
	h1 { margin: 0 0 8px; font-size: 1.25rem; letter-spacing: -0.01em; }
	p { margin: 0; color: #a8aebb; font-size: 0.9rem; line-height: 1.6; }
	code { padding: 2px 6px; border-radius: 5px; background: #22262f; color: #f0c674;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.85rem; }
	button { margin-top: 18px; padding: 10px 16px; border: 1px solid #3a404c; border-radius: 8px;
		background: #22262f; color: #e7e9ed; font: inherit; cursor: pointer; }
	.back { display: inline-block; margin-top: 22px; color: #8fa3bf; text-decoration: none; font-size: 0.85rem; }
	.back:hover { color: #c9d6e8; }
</style>
</head>
<body>
<main>
${body}
<a class="back" href="/">← Back to GMMCCK</a>
</main>
</body>
</html>`;
}

export function errorPage(message: string, showCodes = false) {
	const codes = Object.keys(EXAMS)
		.map((code) => `<code>${code}</code>`)
		.join(' ');
	const hint = showCodes ? `<p style="margin-top: 12px">Valid exam codes: ${codes}</p>` : '';
	return page('Invalid request - GMMCCK', `<h1>Invalid request</h1><p>${escapeHtml(message)}</p>${hint}`);
}

export function autoSubmitPage(params: URLSearchParams) {
	const fields = [...params.entries()]
		.map(([key, value]) => `<input type="hidden" name="${escapeHtml(key)}" value="${escapeHtml(value)}">`)
		.join('\n');
	return page(
		'Fetching result - GMMCCK',
		`<h1>Fetching result</h1><p>Please wait…</p>
<form method="post" action="/public/result">
${fields}
<noscript><button type="submit">Continue</button></noscript>
</form>
<script>document.forms[0].submit()</script>`
	);
}
