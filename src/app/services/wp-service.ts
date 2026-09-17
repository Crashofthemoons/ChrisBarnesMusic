import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { WpContactForm } from "../pages/epk/contact-form/contact-form";
import { catchError, Observable, throwError } from "rxjs";
import { environment } from "../environments/environment";
import { log } from "console";
import { WpEvent } from "../pages/events/events";
import { env } from "process";

@Injectable({
  providedIn: 'root' // Automatically makes the service available app-wide
})
export class WPService {
    private httpClient = inject(HttpClient);

    public getEvents() {
        return this.httpClient.get<WpEvent[]>(environment.WP_GET_EVENTS);
    }

    public postMessage(message: FormData): Observable<FormData> {
        return this.httpClient.post<FormData>(environment.WP_POST_CONTACT_FORM, message)
            .pipe(
                catchError(this.handleError)
            );
    }

    private handleError(error: HttpErrorResponse) {
        if (error.status === 0) {
            // A client-side or network error occurred. Handle it accordingly.
            console.error('An error occurred:', error.error);
        } else {
            // The backend returned an unsuccessful response code.
            // The response body may contain clues as to what went wrong.
            console.error(
                `Backend returned code ${error.status}, body was: `, error.error);
        }
        // Return an observable with a user-facing error message.
        return throwError(() => new Error('Something bad happened; please try again later.'));
    }
}