import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';
import {LESSONS} from './src/generated/content-manifest';

const byLesson = new Map(LESSONS.map(l=>[l.id,l.topicId]));

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(),VitePWA({
      registerType:'prompt',
      injectRegister:false,
      includeAssets:['favicon.svg','exponencial-180.png','content-assets/**/*.svg'],
      manifest:{
        id:'./',name:'Exponencial · Matemática',short_name:'Exponencial',lang:'pt-BR',
        description:'Estudo de matemática com exercícios por etapas, caderno e laboratórios interativos.',
        start_url:'./',scope:'./',display:'standalone',theme_color:'#00ff00',background_color:'#ffffff',
        icons:[
          {src:'exponencial-192.png',sizes:'192x192',type:'image/png'},
          {src:'exponencial-512.png',sizes:'512x512',type:'image/png'},
          {src:'exponencial-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}
        ],
        shortcuts:[
          {name:'Treinar por etapas',url:'./?treino=soma'},
          {name:'Fundamentos de aritmética',url:'./?topico=fundamentos-aritmetica'},
        ]
      },
      workbox:{
        navigateFallback:'index.html',cleanupOutdatedCaches:true,
        globPatterns:['**/*.{js,css,html,woff2,woff,ttf,svg,png,webmanifest}'],
        maximumFileSizeToCacheInBytes:3*1024*1024,
      }
    })],
    base: env.VITE_BASE_PATH || '/',
    build:{
      rollupOptions:{ output:{
        // Teoria e listas de cada tópico formam um arquivo. Evita centenas de requisições na instalação.
        manualChunks(id){
          const key=id.replaceAll('\\','/').match(/\/src\/generated\/(?:lessons|questions)\/([^/]+)\.ts$/)?.[1];
          const topic=key&&byLesson.get(key);
          if(topic)return 'aulas-'+topic;
        }
      }}
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
