import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: 'login', loadComponent:() => import("./core/login/login.component").then(c => c.LoginComponent)},
    {path: '', redirectTo: '/login', pathMatch: 'full'},
    // {path:'', loadComponent:() => import("./forms/forms.component").then(c => c.FormsComponent)},
    {path:'gau-ph-solicitud', loadComponent:() => import("./gau/ph-solicitud/ph-solicitud.component").then(c => c.PhSolicitudComponent)},
    {path:'form01', loadComponent: () => import("./go/form-01/form-01.component").then(c => c.Form01Component)},
    // {path:'gau-form-01', loadComponent: () => import("./gau/form-01/form-01.component").then(c => c.GauForm01Component)},
    {path:'list-procedures', loadComponent: () => import("./list-procedures/list-procedures.component").then(c => c.ListProceduresComponent)},
];
