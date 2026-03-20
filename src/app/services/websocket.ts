import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';

@Injectable({
  providedIn: 'root',
})
export class Websocket {
  private socket$: WebSocketSubject<any> | undefined;

  connect(streamName: string): Observable<any> {
    const url = `wss://fstream.binance.com/ws/${streamName.toLowerCase()}`;
    this.socket$ = webSocket(url);
    return this.socket$.asObservable();
  }

  disconnect() {
    if (this.socket$) {
      this.socket$.complete();
    }
  }
}
