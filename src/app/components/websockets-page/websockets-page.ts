import { Component, ElementRef, ViewChild, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { sampleTime, Subscription } from 'rxjs';
import { Websocket } from '../../services/websocket';
import { Chart, registerables } from 'chart.js';

@Component({
  selector: 'app-websockets-page',
  templateUrl: './websockets-page.html',
  styleUrls: ['./websockets-page.css'],
})
export class WebsocketsPage {
  @ViewChild('chart') chartRef!: ElementRef;
  private subscription: Subscription | undefined;
  chart!: Chart;

  prices: number[] = [];
  labels: string[] = [];

  constructor(private ws: Websocket) {
    Chart.register(...registerables);
  }

  ngAfterViewInit() {
    this.chart = new Chart(this.chartRef.nativeElement, {
      type: 'line',
      data: {
        labels: this.labels,
        datasets: [
          {
            label: 'BTC/USDT',
            data: this.prices,
            borderWidth: 1,
            tension: 0.3,
          },
        ],
      },
      options: {
        animation: false,
      },
    });
  }

  ngOnInit() {
    this.subscription = this.ws
      .connect('btcusdt@trade')
      .pipe(sampleTime(5000))
      .subscribe({
        next: (data) => this.addTrade(data),
        error: (error) => console.error('Ошибка:', error),
      });
  }

  addTrade(trade: any) {
    const price = parseFloat(trade.p);
    const time = new Date(trade.T).toLocaleTimeString();

    this.prices.push(price);
    this.labels.push(time);

    if (this.prices.length > 50) {
      this.prices.shift();
      this.labels.shift();
    }

    if (this.chart) {
      this.chart.update();
    }
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
    this.ws.disconnect();
  }
}
