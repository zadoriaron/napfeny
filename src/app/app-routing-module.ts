import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Items } from './components/items/items';
import { Pictures } from './components/pictures/pictures';
import { Referenc } from './components/referenc/referenc';

const routes: Routes = [
  {path:"", redirectTo:"/about", pathMatch:"full"},
  {path:"about", component:About},
  {path:"contact", component:Contact},
  {path:"items", component:Items},
  {path:"pictures", component:Pictures},
  {path:"referenc", component:Referenc},
  {path:"**", redirectTo:"/about", pathMatch:"full"}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
