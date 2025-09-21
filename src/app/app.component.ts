import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingService } from './common/service/loading.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  // 1-2-3-4-5
  constructor(
    private readonly route: Router,
    private loadingService: LoadingService
  ) {
    console.log('AppComponent 1111');
  }

  ngOnInit() {
    //
    console.log('test oninit');
  }

  handleLoading() {
    this.loadingService.isLoading.next(true);
  }

  handleStopLoading() {
    this.loadingService.isLoading.next(false);
  }
  title = 'duc-angular1';
}
