import { transform } from 'esbuild';
import type { Plugin } from 'rollup';

function getStyleLanguage(id: string): string | null {
	const [filepath = '', query = ''] = id.split('?');
	const langMatch = /(?:^|&)lang\.([a-z]+)/.exec(query);

	if (query.includes('type=style')) return langMatch?.[1] ?? 'css';
	if (filepath.endsWith('.css')) return 'css';
	if (filepath.endsWith('.scss')) return 'scss';
	if (filepath.endsWith('.sass')) return 'sass';
	if (filepath.endsWith('.less')) return 'less';
	if (filepath.endsWith('.styl')) return 'styl';

	return null;
}

export default function styles(): Plugin {
	const cssById = new Map<string, string>();

	return {
		name: 'directus-extension-styles',
		async transform(code, id) {
			const language = getStyleLanguage(id);
			if (!language) return null;

			if (language !== 'css' && language !== 'postcss') {
				this.error(
					`Unsupported style language "${language}" in ${id}. Convert the styles to CSS before building the extension.`
				);
			}

			const result = await transform(code, {
				loader: 'css',
				minify: true,
			});

			cssById.set(id, result.code);

			return {
				code: 'export default undefined;',
				map: { mappings: '' },
			};
		},
		generateBundle(_options, bundle) {
			if (cssById.size === 0) return;

			const css = [...cssById.values()].join('\n');
			const inject = `typeof document!=="undefined"&&(()=>{const e=document.createElement("style");e.textContent=${JSON.stringify(
				css
			)};document.head.appendChild(e);})();`;

			for (const file of Object.values(bundle)) {
				if (file.type === 'chunk' && file.isEntry) {
					file.code = inject + file.code;
				}
			}
		},
	};
}
