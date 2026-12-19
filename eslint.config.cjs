/**
 * Configuración de wp-scripts. Las pruebas siguen en Jest (`wp-scripts test-unit-jest`), así que
 * se apaga la regla de Vitest que prohíbe `expect` dentro de una condición.
 */
const defaultConfig = require( '@wordpress/scripts/config/eslint.config.cjs' );

module.exports = [
	...defaultConfig.map( ( entry ) =>
		entry.rules && 'vitest/no-conditional-expect' in entry.rules
			? {
					...entry,
					rules: {
						...entry.rules,
						'vitest/no-conditional-expect': 'off',
					},
				}
			: entry
	),
];
