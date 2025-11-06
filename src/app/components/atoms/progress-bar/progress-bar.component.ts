import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';

export enum ProgressBarType {
  default = 'default',
  warning = 'warning',
  error = 'error',
  success = 'success',
}

@Component({
  selector: 'progress-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './progress-bar.component.html',
  styleUrl: './progress-bar.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class ProgressBarComponent implements OnInit {
  @Input() progressValue: number = 0;
  @Input() progressType: string = ProgressBarType.default;
  @Input() ariaLabel: string = 'Barra de progreso';
  _progressValue: number = 0;

  ngOnInit(): void {
    this._progressValue = 0;
    setTimeout(() => {
      this._progressValue = this.progressValue;
    }, 100);
  }
}
