import { Component, inject, OnInit, signal } from "@angular/core"; // Added signal
import { CommonModule } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { WpEvent } from "./events";

@Component({
  selector: 'app-events',
  templateUrl: './events.html',
  styleUrls: ['./events.scss'],
  standalone: true,
  imports: [CommonModule],
})
export class EventsComponent implements OnInit {
  private httpClient = inject(HttpClient);

  // Use a signal initialized to an empty array to protect template initialization
  pastEvents = signal<WpEvent[]>([]);
  futureEvents = signal<WpEvent[]>([]);

  ngOnInit(): void {
    this.getEvents();
  }

  getEvents() {
    this.httpClient.get<WpEvent[]>(environment.WORD_PRESS_URL).subscribe({
      next: (results) => {
        if (results && Array.isArray(results)) {
          this.sortEvents(results);
          this.filterEventsByTodaysDate(results);
        }
      },
      error: (err) => console.error('HTTP Failure:', err)
    });
  }

  sortEvents(events: WpEvent[]) {
      events.sort(function(a: WpEvent,b: WpEvent){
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