import {
  onRequestOptions,
  onRequestPost,
  type Env as ContactEnv,
} from './functions/api/contact';

interface FetcherLike {
  fetch(request: Request): Promise<Response>;
}

export interface WorkerEnv extends ContactEnv {
  ASSETS: FetcherLike;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    // Handle contact form API route on Cloudflare Workers (Static Assets).
    if (url.pathname === '/api/contact' || url.pathname === '/api/contact/') {
      if (request.method === 'OPTIONS') {
        return onRequestOptions({ request, env });
      }
      if (request.method === 'POST') {
        return onRequestPost({ request, env });
      }
      return new Response(
        JSON.stringify({ ok: false, error: 'Method not allowed.' }),
        {
          status: 405,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            Allow: 'POST, OPTIONS',
          },
        }
      );
    }

    // Delegate all other requests to the static Astro build in ./dist.
    return env.ASSETS.fetch(request);
  },
};
