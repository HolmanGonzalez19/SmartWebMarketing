import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { CesarEstilosComponent } from './cesar-estilos/cesar-estilos.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: '', component: CesarEstilosComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
