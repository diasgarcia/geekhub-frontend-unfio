import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ComponenteTeste } from './componente-teste/componente-teste';

const routes: Routes = [
    {
        path: 'componente-teste',
        component: ComponenteTeste,
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class MaterialRoutingModule { }
