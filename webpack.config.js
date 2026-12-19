/**
 * Configuración de @wordpress/scripts con dos entradas más. React y su runtime JSX los pone WordPress
 * (`react-jsx-runtime`, desde la 6.6; el plugin pide 6.9): si se incluyera el de node_modules y fuera de
 * otra versión mayor que el de WordPress, las pantallas no se pintarían.
 */
const path = require( 'path' );
const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );

module.exports = {
	...defaultConfig,
	// Además de la pantalla del administrador (index), el panel de Gutenberg (editor) y el del editor clásico
	// (classic): scripts aparte para que el clásico no cargue los paquetes del editor de bloques.
	entry: async () => ( {
		...( await defaultConfig.entry() ),
		editor: path.resolve( __dirname, 'assets/src/editor.tsx' ),
		classic: path.resolve( __dirname, 'assets/src/classic.tsx' ),
	} ),
};
