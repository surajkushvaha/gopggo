import { Component, ChangeDetectionStrategy } from '@angular/core';

(window as any).fileServer = "http://localhost:3000/"
@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'frontend';
}
