import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'compra/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return [{id: '0'}]
    },
  }
];
