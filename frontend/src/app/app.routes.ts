import { Routes } from '@angular/router';

export const routes: Routes = [
    // {path:'', loadComponent:() => import("./forms/forms.component").then(c => c.FormsComponent)},
    {path:'', loadComponent:() => import("./gau-ph-00-solicitud/gau-ph-00-solicitud.component").then(c => c.GauPh00SolicitudComponent)},
    {path:'form01', loadComponent: () => import("./go-form-01/go-form-01.component").then(c => c.GoForm01Component)},
    {path:'gau-form-01', loadComponent: () => import("./gau-form-01/gau-form-01.component").then(c => c.GauForm01Component)},
    {path:'list-procedures', loadComponent: () => import("./list-procedures/list-procedures.component").then(c => c.ListProceduresComponent)},
];
