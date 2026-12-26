const RELATIVE_BASE = 'https://relative.invalid';

/**
 * Keep in-app redirects on this origin. Protocol-relative values and paths that normalize to `//...`
 * would otherwise send the browser to another site after login or TFA setup.
 */
export function getSafeAppRedirect(redirect: unknown, fallback: string): string {
	if (typeof redirect !== 'string' || redirect.length === 0) return fallback;
	if (redirect.startsWith('/') === false || redirect.startsWith('//') || redirect.includes('\\')) return fallback;

	try {
		const resolved = new URL(redirect, RELATIVE_BASE);

		if (resolved.origin !== RELATIVE_BASE || resolved.pathname.startsWith('//')) {
			return fallback;
		}

		return redirect;
	} catch {
		return fallback;
	}
}
