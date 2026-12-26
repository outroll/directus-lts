import { describe, expect, test } from 'vitest';
import { getSafeAppRedirect } from './get-safe-app-redirect';

describe('getSafeAppRedirect', () => {
	test('returns in-app paths unchanged', () => {
		expect(getSafeAppRedirect('/content/articles', '/content')).toBe('/content/articles');
	});

	test('falls back for missing or non-string values', () => {
		expect(getSafeAppRedirect(undefined, '/content')).toBe('/content');
		expect(getSafeAppRedirect(['/content'], '/login')).toBe('/login');
	});

	test('falls back for off-site and protocol-relative redirects', () => {
		expect(getSafeAppRedirect('https://evil.example', '/content')).toBe('/content');
		expect(getSafeAppRedirect('//evil.example', '/content')).toBe('/content');
		expect(getSafeAppRedirect('/\\evil.example', '/content')).toBe('/content');
		expect(getSafeAppRedirect('/..//evil.example', '/content')).toBe('/content');
		expect(getSafeAppRedirect('/foo/..//evil.example', '/login')).toBe('/login');
	});
});
