// wp-scripts 38 ya no trae la configuración de Jest: el preset y la transformación con Babel se declaran aquí.
module.exports = {
	preset: '@wordpress/jest-preset-default',
	transform: {
		'\\.[jt]sx?$': [
			'babel-jest',
			{
				babelrc: false,
				configFile: false,
				presets: [ '@wordpress/babel-preset-default' ],
			},
		],
	},
	testPathIgnorePatterns: [ '/node_modules/', '<rootDir>/vendor/', '<rootDir>/dist/' ],
	globalSetup: '<rootDir>/tests/js/global-setup.js',
};
