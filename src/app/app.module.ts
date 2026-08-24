import { NgModule } from '@angular/core';
import {RouterLink, RouterModule, RouterOutlet} from '@angular/router';
import { EpkComponent } from './pages/epk/epk.component';
import { EventsComponent } from './pages/events/events.component';
import { HomeComponent } from './pages/home/home.component';
import { HeaderComponent } from './pages/header/header.component';
import { FooterComponent } from './pages/footer/footer.component';
@NgModule({
  imports: [RouterLink,
            RouterModule,
            RouterOutlet,
            HeaderComponent,
            FooterComponent
  ]
})
export class AppModule {}