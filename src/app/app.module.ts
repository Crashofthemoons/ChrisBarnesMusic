import { NgModule } from '@angular/core';
import {RouterLink, RouterModule, RouterOutlet} from '@angular/router';
import { EpkComponent } from './pages/epk/epk.component';
import { EventsComponent } from './pages/events/events.component';
import { HomeComponent } from './pages/home/home.component';
import { HeaderComponent } from './pages/header/header.component';
import { FooterComponent } from './pages/footer/footer.component';
import { AudioPlayerComponent } from './pages/epk/audio-player/audio-player.component';
@NgModule({
  imports: [RouterLink,
            RouterModule,
            RouterOutlet,
            HeaderComponent,
            FooterComponent,
            AudioPlayerComponent
  ]
})
export class AppModule {}