import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { map, Observable, timeout } from 'rxjs';
import {environment} from '../environments/environment';

@Injectable({
  providedIn: 'root' // 👈 Registers globally and enables tree-shaking
})
export class WordPressService {
    constructor(
        private http: HttpClient,
        private router: Router
    ) {}


    public getEvents(): Observable<any> {
        return this.http.get<any[]>(environment.WORD_PRESS_URL);
        // return this.getJsonContent(environment.WORD_PRESS_URL).pipe(
        //     map((result) => {
        //         return result;
        //     })
        // );
    }

    private getHeaders(): HttpHeaders {
     const headers = new HttpHeaders()
        .set('Content-Type', 'application/json; charset=utf-8');
     return headers;
    }

    private getJsonContent(url: string): Observable<any> {
        return this.http
            .get(url, {headers: this.getHeaders() });
    }
}