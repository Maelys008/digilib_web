// import { defineConfig } from 'vite';
// import laravel from 'laravel-vite-plugin';
// import react from '@vitejs/plugin-react';

// export default defineConfig({
//     plugins: [
//         laravel({
//             input: 'resources/js/app.jsx',
//             refresh: true,
//         }),
//         react(),
//     ],
//     server: {
//         host: '0.0.0.0',
//         port: 5173,
//         strictPort: true,
//         cors: { origin: '*' },
//         hmr: {
//             host: 'localhost',
//             port: 5173,
//             protocol: 'ws',
//         },
//         allowedHosts: 'all',
//     },
//     resolve: {
//         alias: { "@": "/resources/js" },
//     },
// });

import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx',
            refresh: true,
        }),
        react(),
    ],
    // server: {
    //     host: '0.0.0.0',
    //     port: 5173,
    //     strictPort: true,
    //     cors: true,
    //     hmr: {
    //         host: 'localhost', // On laisse localhost pour le serveur de développement local
    //         protocol: 'ws',    // WebSocket standard pour le Hot Module Replacement
    //     },
    // },
    server: {
        host: '0.0.0.0',
        port: 5173,
        strictPort: true,
        cors: true,
        allowedHosts: ['.ngrok-free.dev'], // Permet à Ngrok de communiquer avec Vite
        hmr: {
            host: 'localhost',
            protocol: 'ws',
        },
    },
    resolve: {
        alias: {
            "@": "/resources/js",
        },
    },
});