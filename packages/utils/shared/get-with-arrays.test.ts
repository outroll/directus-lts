import { test, expect } from 'vitest';

import { get } from './get-with-arrays.js';

test('Returns static value from object', () => {
	const input = { test: { path: 'example' } };
	expect(get(input, 'test.path')).toBe('example');
});

test('Returns default value if path does not exist in object', () => {
	const input = { test: { path: 'example' } };
	expect(get(input, 'test.wrong', 'default value')).toBe('default value');
});

test('Returns values in array path as flattened array', () => {
	const input = { test: [{ path: 'example' }, { path: 'another' }] };
	expect(get(input, 'test.path')).toEqual(['example', 'another']);
});

test('Returns values in array path as flattened array', () => {
	const input = { test: [{ path: 'example' }, { falsePath: 'another' }] };
	expect(get(input, 'test:collection.path')).toEqual(['example']);
});

test('Returns the default value when the path exceeds the maximum depth', () => {
	const input = { email: 'user@example.com' };
	const path = `email${'.toString'.repeat(25)}`;

	expect(get(input, path, 'default value')).toBe('default value');
});

test('Resolves a path at the maximum allowed depth', () => {
	let input: Record<string, any> = { value: 'ok' };

	for (let i = 0; i < 24; i++) {
		input = { nested: input };
	}

	expect(get(input, `${'nested.'.repeat(24)}value`)).toBe('ok');
});
