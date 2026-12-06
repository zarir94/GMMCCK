import { redirect, type Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	let allow = event.cookies.get('allow') == 'true';
	const isPublic = event.url.pathname === '/public' || event.url.pathname.startsWith('/public/');
	if (!allow && !isPublic && event.url.pathname != '/sorry') return redirect(303, '/sorry');
	if (allow && event.url.pathname == '/sorry') return redirect(303, '/');

	const response = await resolve(event);
	return response;
};

