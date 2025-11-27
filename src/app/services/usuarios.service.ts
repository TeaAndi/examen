import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, finalize, tap } from 'rxjs/operators';

export interface Usuario {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: { lat: string; lng: string };
  };
  phone: string;
  website: string;
  company: { name: string; catchPhrase: string; bs: string };
}

@Injectable({ providedIn: 'root' })
export class UsuariosService {
  private url = 'https://jsonplaceholder.typicode.com/users';

  private usersSubject = new BehaviorSubject<Usuario[] | null>(null);
  users$ = this.usersSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSubject.asObservable();

  private errorSubject = new BehaviorSubject<string | null>(null);
  error$ = this.errorSubject.asObservable();

  constructor(private http: HttpClient) {}

  loadUsers(): void {
    // if already loaded, do not re-fetch
    if (this.usersSubject.value && this.usersSubject.value.length > 0) {
      return;
    }

    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    this.http
      .get<Usuario[]>(this.url)
      .pipe(
        tap((data) => this.usersSubject.next(data)),
        catchError((err) => {
          const msg = 'Error al obtener usuarios';
          this.errorSubject.next(msg);
          // push an empty array to users to avoid nulls in subscribers
          this.usersSubject.next([]);
          return of([] as Usuario[]);
        }),
        finalize(() => this.loadingSubject.next(false))
      )
      .subscribe();
  }

  // helper to force reload
  refresh(): void {
    this.usersSubject.next(null);
    this.loadUsers();
  }
}
