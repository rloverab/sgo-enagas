import { Route, Routes } from '@angular/router';
import { canActivate, redirectToDashboardIfLoggedIn } from './services/auth/auth.guard';
import { DevPlaygroundComponent } from './components/dev-playground/dev-playground.component';
import { environment } from '../environments/environment';

const devRoute: Route = {
    path: 'dev',
    component: DevPlaygroundComponent
    // loadComponent: () => import("./components/dev-playground/dev-playground.component").then(c => c.DevPlaygroundComponent)
    // Opcional: protege esta ruta para que no sea accesible públicamente incluso en dev
    // canActivate: [canActivate] 
};

export const routes: Routes = [
    {
        path: '',
        canActivate: [redirectToDashboardIfLoggedIn],
        children: []
        // redirectTo: '/login', 
        // pathMatch: 'full' 
    },


    // Rutas públicas
    {
        path: 'login',
        loadComponent: () => import("./core/login/login.component").then(c => c.LoginComponent)
    },

    // Rutas privadas
    {
        path: 'dashboard',
        loadComponent: () => import("./components/dashboard/dashboard.component").then(c => c.DashboardComponent),
        canActivate: [canActivate],
        children: [
            {
                path: 'gau-ph-solicitud',
                loadComponent: () => import("./components/gau/ph-solicitud/ph-solicitud.component").then(c => c.PhSolicitudComponent),
                // canActivate: [canActivate]
            },
            {
                path: 'form01',
                loadComponent: () => import("./go/form-01/form-01.component").then(c => c.Form01Component),
                // canActivate: [canActivate]
            },
            // {path:'gau-form-01', loadComponent: () => import("./gau/form-01/form-01.component").then(c => c.GauForm01Component)},
            {
                path: 'activities',
                loadComponent: () => import("./components/list-procedures/list-procedures.component").then(c => c.ListProceduresComponent),
                // canActivate: [canActivate]
            },
            {
                path: 'user',
                loadComponent: () => import("./components/user/user.component").then(c => c.UserComponent),
                // canActivate: [canActivate]
            }
        ]
    },
    {
        path: 'user',
        loadComponent: () => import("./components/user/user.component").then(c => c.UserComponent),
        // canActivate: [canActivate]
    }
    ,
    (!environment.production ? devRoute : {})
    // {
    //     path: 'designar',
    //     loadComponent: () => import("./components/gau/ph-designar/ph-designar.component").then(c => c.PhDesignarComponent),
    // }
    // Rutas comodín (404)
    // {
    //     path: '**',
    //     redirectTo: '/404'
    // }
];
