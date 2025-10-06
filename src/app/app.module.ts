import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MiniAnComponent } from './mini-an/mini-an.component';
import { ContainerComponent } from './container/container.component';
import { ProductlistComponent } from './container/productlist/productlist.component';
import { FormsModule } from '@angular/forms';
import { SearchComponent } from './container/search/search.component';
import { HeaderComponent } from './container/header/header.component';
import { TopHeaderComponent } from './container/top-header/top-header.component';

@NgModule({
  declarations: [
    AppComponent,
    MiniAnComponent,
    ContainerComponent,
    ProductlistComponent,
    SearchComponent,
    HeaderComponent,
    TopHeaderComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
