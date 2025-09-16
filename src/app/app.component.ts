import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  // 1-2-3-4-5
  constructor(private readonly route: Router) {
    console.log('AppComponent 1111');
  }

  ngOnInit() {
    //
    console.log('test oninit');
  }

  title = 'duc-angular1';
}
