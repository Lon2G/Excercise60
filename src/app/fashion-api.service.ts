import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, retry, catchError, throwError } from "rxjs";
import { Fashion } from "./models/Fashion";

@Injectable({ providedIn: "root" })
export class FashionAPIService {
  private baseUrl = "http://localhost:3002"; // <-- gọi thẳng server

  constructor(private _http: HttpClient) {}

  getFashions(): Observable<Fashion[]> {
    return this._http.get<Fashion[]>(`${this.baseUrl}/fashions`).pipe(
      retry(3),
      catchError(this.handleError)
    );
  }

  getFashion(id: string): Observable<Fashion> {
    return this._http.get<Fashion>(`${this.baseUrl}/fashions/${id}`).pipe(
      retry(3),
      catchError(this.handleError)
    );
  }

  handleError(error: HttpErrorResponse) {
    return throwError(() => new Error(error.message));
  }
}