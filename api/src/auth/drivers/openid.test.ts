import { describe, expect, test, vi } from 'vitest';
import { OpenIDAuthDriver } from './openid.js';

function createDriver() {
	const authorizationUrl = vi.fn().mockReturnValue('https://idp.example/authorize');
	const driver = Object.create(OpenIDAuthDriver.prototype) as OpenIDAuthDriver;

	driver.client = Promise.resolve({ authorizationUrl } as any);
	driver.redirectUrl = 'https://app.example/auth/login/myidp/callback';
	driver.config = {};

	return { driver, authorizationUrl };
}

describe('OpenIDAuthDriver.generateAuthUrl', () => {
	test('does not allow caller-supplied reserved parameters to override server values', async () => {
		const { driver, authorizationUrl } = createDriver();

		await driver.generateAuthUrl('a'.repeat(43), false, {
			client_id: 'attacker',
			redirect_uri: 'https://attacker.example/callback',
			state: 'attacker',
			nonce: 'attacker',
			code_challenge: 'attacker',
			code_challenge_method: 'plain',
			scope: 'admin',
		} as any);

		const params = authorizationUrl.mock.calls[0]![0];

		expect(params.client_id).toBeUndefined();
		expect(params.redirect_uri).toBe(driver.redirectUrl);
		expect(params.state).toBe(params.code_challenge);
		expect(params.nonce).toBe(params.code_challenge);
		expect(params.code_challenge).not.toBe('attacker');
		expect(params.code_challenge_method).toBe('S256');
		expect(params.scope).toBe('openid profile email');
	});

	test('continues to forward provider-specific parameters', async () => {
		const { driver, authorizationUrl } = createDriver();

		await driver.generateAuthUrl('a'.repeat(43), false, { kc_action: 'UPDATE_PASSWORD' } as any);

		expect(authorizationUrl.mock.calls[0]![0].kc_action).toBe('UPDATE_PASSWORD');
	});
});
