import { Component } from '@angular/core';
import { IconComponent } from "./components/atoms/icon/icon.component";
import { ProgressBarComponent } from "./components/atoms/progress-bar/progress-bar.component";

@Component({
  selector: 'app-root',
  imports: [IconComponent, ProgressBarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'prueba-alphas';
}
