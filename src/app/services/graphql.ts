import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Graphql {
  private url = 'https://countries.trevorblades.com/';

  http = inject(HttpClient);

  get(): Observable<any> {
    return this.http.post(this.url, {
      query: `
        query {
          countries {
            code
            name
            capital
          }
        }
      `,
    });
  }
}
