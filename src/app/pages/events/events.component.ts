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
  allEvents = signal<WpEvent[]>([]);

  ngOnInit(): void {
    this.getEvents();
  }

  getEvents() {
    this.httpClient.get<WpEvent[]>(environment.WORD_PRESS_URL).subscribe({
      next: (results) => {
        if (results && Array.isArray(results)) {
          this.sortEvents(results);
          this.allEvents.set(results); // Update the signal securely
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
          console.log(aDate, bDate, 'event date')

          return bDate.getTime() - aDate.getTime();
    });
  }
}