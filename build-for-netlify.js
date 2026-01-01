import { build } from 'vite';
import { resolve } from 'path';

// Build the client for Netlify deployment
async function buildForNetlify() {
  try {
    await build({
      root: './client',
      build: {
        outDir: '../dist',
        emptyOutDir: true,
      },
      define: {
        'process.env.VITE_EMAILJS_PUBLIC_KEY': JSON.stringify('8U8OWM9sgXnf_lqCY')
      }
    });
    console.log('✅ Built successfully for Netlify deployment');
  } catch (error) {
    console.error('❌ Build failed:', error);
    process.exit(1);
  }
}

buildForNetlify();