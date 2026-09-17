import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { RouterOutlet, RouterLink, RouterLinkActive } from "@angular/router";
import { AudioPlayerComponent } from "./audio-player/audio-player.component";
import { ContactFormComponent } from "./contact-form/contact-form.component";

@Component({
    selector: 'app-epk',
    templateUrl: './epk.html',
    styleUrls: ['./epk.scss'],
    providers: [],
    imports: [AudioPlayerComponent, ContactFormComponent]
})
export class EpkComponent implements OnInit {
    ngOnInit(): void {

    }

}