import { Routes } from '@angular/router';
import { HomePage } from './Core/Components/home-page/home-page';
import { Sandbox } from './Core/Components/sandbox/sandbox';
import { Compra } from './Core/Components/compra/compra';

export const routes: Routes = [
    {
        path: '',
        component: HomePage
    },
    {
        path: 'test',
        component: Sandbox
    },
    {
        path: 'compra/:id',
        component: Compra
    }
];
