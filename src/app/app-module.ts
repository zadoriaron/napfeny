import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { About } from './components/about/about';
import { Items } from './components/items/items';
import { Referenc } from './components/referenc/referenc';
import { Pictures } from './components/pictures/pictures';
import { Contact } from './components/contact/contact';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    About,
    Items,
    Referenc,
    Pictures,
    Contact
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule { }
