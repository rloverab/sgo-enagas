import { Routes } from '@angular/router';
import { canActivate } from './services/auth/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },

    // Rutas públicas
    {
        path: 'login',
        loadComponent: () => import("./core/login/login.component").then(c => c.LoginComponent)
    },

    // Rutas privadas
    {
        path: 'dashboard',
        loadComponent: () => import("./components/dashboard/dashboard.component").then(c => c.DashboardComponent),
        children: [
            {
                path: 'gau-ph-solicitud',
                loadComponent: () => import("./gau/ph-solicitud/ph-solicitud.component").then(c => c.PhSolicitudComponent),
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
                loadComponent: () => import("./list-procedures/list-procedures.component").then(c => c.ListProceduresComponent),
                // canActivate: [canActivate]
            }
        ]
        // canActivate: [canActivate]
    },
    // {
    //     path: 'gau-ph-solicitud',
    //     loadComponent: () => import("./gau/ph-solicitud/ph-solicitud.component").then(c => c.PhSolicitudComponent),
    //     // canActivate: [canActivate]
    // },
    // {
    //     path: 'form01',
    //     loadComponent: () => import("./go/form-01/form-01.component").then(c => c.Form01Component),
    //     // canActivate: [canActivate]
    // },
    // // {path:'gau-form-01', loadComponent: () => import("./gau/form-01/form-01.component").then(c => c.GauForm01Component)},
    // {
    //     path: 'activities',
    //     loadComponent: () => import("./list-procedures/list-procedures.component").then(c => c.ListProceduresComponent),
    //     // canActivate: [canActivate]
    // },

    // Rutas comodín (404)
    // {
    //     path: '**',
    //     redirectTo: '/404'
    // }
];
