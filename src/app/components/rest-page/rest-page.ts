import { Component, effect, inject } from '@angular/core';
import { Rest } from '../../services/rest';
import { firstValueFrom } from 'rxjs';
import { injectQuery } from '@tanstack/angular-query-experimental';

@Component({
  selector: 'app-rest-page',
  imports: [],
  templateUrl: './rest-page.html',
  styleUrl: './rest-page.css',
})
export class RestPage {
  private service = inject(Rest);

  postsQuery = injectQuery(() => ({
    queryKey: ['posts'],
    queryFn: () => firstValueFrom(this.service.getPosts()),
  }));
}