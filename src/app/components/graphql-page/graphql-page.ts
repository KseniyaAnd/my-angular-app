import { Component, importProvidersFrom } from '@angular/core';
import { Graphql } from '../../services/graphql';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-graphql-page',
  imports: [],
  templateUrl: './graphql-page.html',
  styleUrl: './graphql-page.css',
  providers: [HttpClient],
})
export class GraphqlPage {
  countries: any[] = [];

  constructor(private service: Graphql) {}

  ngOnInit(): void {
    this.service.get().subscribe((res: any) => {
      this.countries = res.data.countries;
    });
  }
}
