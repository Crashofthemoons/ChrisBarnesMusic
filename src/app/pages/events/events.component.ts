import { Component, inject, OnInit, signal } from "@angular/core"; // Added signal
import { CommonModule } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { WpEvent } from "./events";
import { WPService } from "../../services/wp-service";

@Component({
    selector: 'app-events',
    templateUrl: './events.html',
    styleUrls: ['./events.scss'],
    standalone: true,
    imports: [CommonModule],
})
export class EventsComponent implements OnInit {
    private httpClient = inject(HttpClient);
    private wpService = inject(WPService);
    isLoading = signal<boolean>(true);

    // Use a signal initialized to an empty array to protect template initialization
    pastEvents = signal<WpEvent[]>([]);
    futureEvents = signal<WpEvent[]>([]);

    ngOnInit(): void {
        this.isLoading.set(true);
        this.wpService.getEvents().subscribe({
            next: (results) => {
                if (results && Array.isArray(results)) {
                    this.setDefaultEventPhoto(results);
                    this.sortEvents(results);
                    this.filterEventsByTodaysDate(results);
                    console.log(results, this.futureEvents, this.pastEvents)
                }
                this.isLoading.set(false);
            },
            error: (err) => {console.error('HTTP Failure:', err)
                this.isLoading.set(false);
            }
        });
    }

    setDefaultEventPhoto(results: WpEvent[]) {
        results.forEach((r) => {
            if (r.acf!.eventphoto!) {
                return;
            } else {
                r.acf!.eventphoto = "Z08_9489.jpg";
            }
        })
    }

    sortEvents(events: WpEvent[]) {
        events.sort(function (a: WpEvent, b: WpEvent) {
            let aDate = new Date(a.acf!.eventdate!);
            let bDate = new Date(b.acf!.eventdate!);
            if (!aDate || !bDate) return -1;

            return bDate.getTime() - aDate.getTime();
        });
    }

    filterEventsByTodaysDate(events: WpEvent[]) {
        const today = new Date();
        const fEvents = events.filter((e) => {
            return today <= new Date(e.acf!.eventdate!)
        })
        const pEvents = events.filter((e) => {
            return today > new Date(e.acf!.eventdate!)
        })
        this.futureEvents.set(fEvents);
        this.pastEvents.set(pEvents);
    }
}