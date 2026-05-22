import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'mfe-ventas',
    loadComponent: () => 
      loadRemoteModule({
        remoteName: 'mfe-ventas',
        exposedModule: './Component'
      }).then(m => m.App).catch(err => console.error(err))
  }
];
