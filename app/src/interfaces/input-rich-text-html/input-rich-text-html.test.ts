import { createTestingPinia } from '@pinia/testing';
import { mount } from '@vue/test-utils';
import { setActivePinia } from 'pinia';
import { beforeEach, expect, test, vi } from 'vitest';
import { createI18n } from 'vue-i18n';

import InputRichTextHtml from './input-rich-text-html.vue';

const i18n = createI18n({ legacy: false });

vi.spyOn(i18n.global, 't').mockImplementation((key: any) => key);

beforeEach(() => {
	setActivePinia(
		createTestingPinia({
			createSpy: vi.fn,
		})
	);
});

function mountEditor(tinymceOverrides: Record<string, unknown> | null = null) {
	return mount(InputRichTextHtml, {
		props: {
			value: '<p>Hello</p>',
			disabled: false,
			tinymceOverrides,
		},
		global: {
			plugins: [i18n],
			stubs: {
				Editor: {
					name: 'Editor',
					props: ['init', 'licenseKey', 'disabled', 'modelValue', 'modelEvents'],
					template: '<div class="editor-stub" />',
				},
				'v-dialog': true,
				'v-drawer': true,
				'v-upload': true,
				'v-card': true,
				'v-card-title': true,
				'v-card-text': true,
				'v-card-actions': true,
				'v-input': true,
				'v-checkbox': true,
				'v-button': true,
				'v-select': true,
				'v-tabs': true,
				'v-tab': true,
				'v-tabs-items': true,
				'v-tab-item': true,
				'v-textarea': true,
				'v-icon': true,
				'interface-input-code': true,
			},
		},
	});
}

test('always passes the GPL license key to TinyMCE', () => {
	const wrapper = mountEditor();
	const editor = wrapper.findComponent({ name: 'Editor' });

	expect(editor.props('licenseKey')).toBe('gpl');
	expect(editor.props('init').license_key).toBe('gpl');
});

test('keeps the GPL license key even when TinyMCE overrides try to replace it', () => {
	const wrapper = mountEditor({
		license_key: 'commercial-override',
		branding: true,
	});

	const editor = wrapper.findComponent({ name: 'Editor' });

	expect(editor.props('licenseKey')).toBe('gpl');
	expect(editor.props('init').license_key).toBe('gpl');
	expect(editor.props('init').branding).toBe(true);
});
