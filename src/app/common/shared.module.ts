import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzNotificationModule } from 'ng-zorro-antd/notification';
import { NzTreeSelectModule } from 'ng-zorro-antd/tree-select';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { LoadingComponent } from './components/loading/loading.component';
import { OtherComponent } from './components/other/other.component';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzMenuModule } from 'ng-zorro-antd/menu';
@NgModule({
  declarations: [LoadingComponent, OtherComponent],
  imports: [CommonModule, NzSpinModule, NzIconModule],
  exports: [
    CommonModule,
    RouterModule,
    NzIconModule,
    NzLayoutModule,
    NzFormModule,
    NzInputModule,
    NzCheckboxModule,
    NzButtonModule,
    NzAvatarModule,
    NzTreeSelectModule,
    NzNotificationModule,
    ReactiveFormsModule,
    NzAlertModule,
    LoadingComponent,
    NzSpinModule,
    NzMenuModule,
  ],
})
export class SharedModule {}

// Alt+Shift+F
// Alt+Shift+O
