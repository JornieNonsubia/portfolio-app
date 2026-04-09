import { Routes } from '@angular/router';
import { HomeComponent } from './core/home-component/home-component';
import { TodoToy } from './toys/todo-toy/todo-toy';


export const routes: Routes = [
    {
        path: "", component: HomeComponent
    },
    {
        path: "todo", component: TodoToy
    }
];
