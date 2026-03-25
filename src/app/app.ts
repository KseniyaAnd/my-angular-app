import { Component, signal } from '@angular/core';
import { WebsocketsPage } from './components/websockets-page/websockets-page';
import { GraphqlPage } from './components/graphql-page/graphql-page';
import { RestPage } from './components/rest-page/rest-page';

@Component({
  selector: 'app-root',
  imports: [WebsocketsPage, GraphqlPage, RestPage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('my-angular-app');
}
