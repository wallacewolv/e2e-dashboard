import { Component } from '@angular/core';

import { DashComponent } from './dash/dash.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DashComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'e2e-dashboard';
}
