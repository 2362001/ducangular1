import { Component, Input } from '@angular/core';
import { LoadingService } from '../../service/loading.service';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.scss'],
})
export class LoadingComponent {
  @Input() isLoadingComponent: boolean = true;
  constructor(private readonly loadingService: LoadingService) {
    this.loadingService.isLoading.subscribe((value) => {
      this.isLoadingComponent = value;
    });
  }

  //vấn đề về observable

  //  this.userService.getUsers().subscribe({
  //     next: (data) => {
  //       this.users = data;
  //       this.loading = false;
  //     },
  //     error: (err) => {
  //       console.error('Lỗi khi gọi API', err);
  //       this.loading = false;
  //     },
  //   });

  // getUsers(): Observable<User[]> {
  //   return this.http.get<User[]>(this.apiUrl); => là observable giống stream java
  // }
}
