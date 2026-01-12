import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'connection', pathMatch: 'full' },
  { 
    path: 'connection', 
    loadComponent: () => import('./features/connection/connection.component').then(m => m.ConnectionComponent)
  },
  {
    path: 'config',
    children: [
      { path: '', redirectTo: 'keys', pathMatch: 'full' },
      { path: 'keys', loadComponent: () => import('./features/keymap-editor/keymap-editor.component').then(m => m.KeymapEditorComponent) },
      { path: 'lighting', loadComponent: () => import('./features/lighting/lighting.component').then(m => m.LightingComponent) },
      // { path: 'apply', loadComponent: () => import('./features/apply-changes/apply-changes.component').then(m => m.ApplyChangesComponent) },
    ]
  },
  { path: '**', redirectTo: 'connection' }
];
