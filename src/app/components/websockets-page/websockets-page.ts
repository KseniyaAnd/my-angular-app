import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { Websocket } from '../../services/websocket';

@Component({
  selector: 'app-websockets-page',
  imports: [],
  templateUrl: './websockets-page.html',
  styleUrl: './websockets-page.css',
})
export class WebsocketsPage {
  private subscription: Subscription | undefined;

  constructor(private ws: Websocket) {}

  ngOnInit() {
    this.subscription = this.ws.connect('btcusdt@trade').subscribe({
      next: (data) => console.log('Пришли данные:', data),
      error: (error) => console.error('Ошибка:', error),
      complete: () => console.log('Соединение закрыто'),
    });
  }

  ngOnDestroy() {
    this.ws.disconnect();
  }
}
