import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component';
import { MisHabilidadesComponent } from './mis-habilidades/mis-habilidades.component';
import { SobreMiComponent } from './sobre-mi/sobre-mi.component';

export const routes: Routes = [
    {
        path:"inicio",
        component: InicioComponent
    },
    {
        path:"mis_habilidades",
        component: MisHabilidadesComponent
    },
    {
        path:"sobre_mi",
        component: SobreMiComponent
    },
    {
        path:"",
        component:InicioComponent
    }
];
