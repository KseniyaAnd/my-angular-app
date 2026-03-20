import { Component, signal } from '@angular/core';
import { WebsocketsPage } from './components/websockets-page/websockets-page';

@Component({
  selector: 'app-root',
  imports: [WebsocketsPage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('my-angular-app');
}
