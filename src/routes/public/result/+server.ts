import { error, type RequestHandler } from '@sveltejs/kit';
import { EXAMS, type ExamCode } from './constants';
import { autoSubmitPage, errorPage, htmlResponse } from './html';
import { getResult } from './session';
import { transformResultHtml } from './transform';

export const GET: RequestHandler = ({ url }) => {
	if ([...url.searchParams.keys()].length === 0) error(404);
	return htmlResponse(autoSubmitPage(url.searchParams));
};

export const POST: RequestHandler = async ({ request }) => {
	let data: FormData;
	try {
		data = await request.formData();
	} catch {
		return htmlResponse(errorPage('Could not read the submitted form.'), 400);
	}

	const roll = String(data.get('roll') ?? '').trim();
	const session = String(data.get('session') ?? '').trim();
	const exam = String(data.get('exam') ?? '').trim();

	if (!/^\d+$/.test(roll)) return htmlResponse(errorPage('Roll must be an integer.'), 400);

	const match = /^(20\d{2})-(20\d{2})$/.exec(session);
	if (!match || Number(match[2]) !== Number(match[1]) + 1)
		return htmlResponse(errorPage('Session must be two consecutive years, like 2025-2026.'), 400);

	if (!Object.prototype.hasOwnProperty.call(EXAMS, exam))
		return htmlResponse(errorPage('Unknown exam code.', true), 400);

	try {
		const html = await getResult(roll, session, exam as ExamCode);
		return htmlResponse(transformResultHtml(html));
	} catch {
		return htmlResponse(errorPage('Could not fetch the result. Please try again.'), 502);
	}
};
