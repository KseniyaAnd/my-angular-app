import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Rest {
  private http = inject(HttpClient);
  private url = 'https://jsonplaceholder.typicode.com';

  getPosts() {
    return this.http.get<any[]>(`${this.url}/posts`);
  }
}
