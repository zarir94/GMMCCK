import { CookieJar } from 'tough-cookie';
import { BASE_URL, EXAMS, type ExamCode } from './constants';

const MAX_RETRY = 3;
const MAX_REDIRECTS = 5;
const TIMEOUT = 20_000;
const RETRY_DELAY = 1000;

const HEADERS: Record<string, string> = {
	'User-Agent':
		'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36',
	Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
	'Accept-Encoding': 'gzip, deflate, sdch',
	'Accept-Language': 'en-US,en;q=0.8',
	Connection: 'keep-alive',
	'Cache-Control': 'max-age=0',
	'Upgrade-Insecure-Requests': '1'
};

const jar = new CookieJar();
let csrfToken: string | null = null;
let tail: Promise<unknown> = Promise.resolve();

async function sessionFetch(url: string, init: RequestInit = {}) {
	const headers = new Headers(HEADERS);
	if (init.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
	const cookie = await jar.getCookieString(url);
	if (cookie) headers.set('cookie', cookie);

	const response = await fetch(url, {
		...init,
		headers,
		redirect: 'manual',
		signal: AbortSignal.timeout(TIMEOUT)
	});
	for (const setCookie of response.headers.getSetCookie()) await jar.setCookie(setCookie, url);
	return response;
}

async function ensureCsrf() {
	if (csrfToken) return csrfToken;
	const html = await (await sessionFetch(`${BASE_URL}?tmpl=component`)).text();
	const token = html.match(/"csrf\.token"\s*:\s*"([^"]+)"/)?.[1];
	if (!token) throw new Error('Cannot parse the CSRF token.');
	csrfToken = token;
	return token;
}

async function fetchResult(roll: string, session: string, exam: ExamCode) {
	for (let attempt = 1; attempt <= MAX_RETRY; attempt++) {
		try {
			const csrf = await ensureCsrf();
			const params = new URLSearchParams({
				'jform[exam_name]': EXAMS[exam],
				'jform[session]': session,
				'jform[roll]': roll,
				task: 'academyaid.showResult',
				[csrf]: '1',
				tmpl: 'component'
			});

			let response = await sessionFetch(`${BASE_URL}?${params}`);
			let location = response.headers.get('location') ?? '';
			let redirects = 0;
			while (location.includes('task=academyaid.showResult')) {
				if (++redirects > MAX_REDIRECTS) throw new Error(`Too many redirects (${MAX_REDIRECTS}).`);
				response = await sessionFetch(new URL(location, BASE_URL).href);
				location = response.headers.get('location') ?? '';
			}

			if (!location.includes('layout=result')) {
				csrfToken = null;
				throw new Error(`Invalid redirect: "${location}"`);
			}

			const result = await sessionFetch(`${BASE_URL}?layout=result&tmpl=component`);
			return await result.text();
		} catch (err) {
			if (attempt === MAX_RETRY) throw err;
			await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY * attempt));
		}
	}
	throw new Error('Max retries reached.');
}

function serialized<T>(task: () => Promise<T>): Promise<T> {
	const result = tail.then(task, task);
	tail = result.then(
		() => undefined,
		() => undefined
	);
	return result;
}

export function getResult(roll: string, session: string, exam: ExamCode) {
	return serialized(() => fetchResult(roll, session, exam));
}
