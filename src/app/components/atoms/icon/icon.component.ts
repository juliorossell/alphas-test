import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  standalone: true,
  selector: 'icon',
  imports: [CommonModule],
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class IconComponent implements OnInit {
  @Input() name: string = '';
  @Input() iconType: 'font' | 'image' = 'font';
  @Input() size: number = 24;
  @Input() color: string = 'black';
  @Input() rotate: number = 0;
  @Input() flip: 'horizontal' | 'vertical' | 'none' = 'none';
  @Input() spin: boolean = false;
  @Input() spinSpeed: number = 1;
  @Input() title: string = '';
  @Input() ariaLabel: string = '';
  @Input() className: string = '';
  @Input() style: { [key: string]: string } = {};
  @Input() onClick: () => void = () => {};

  ngOnInit() {
    if (this.iconType === 'image') {
      this.style = {
        width: `${this.size}px`,
        height: `${this.size}px`,
      };
    } else {
      this.style = {
        fontSize: `${this.size}px`,
        color: this.color,
      };
    }
  }
}
