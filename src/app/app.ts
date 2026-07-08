import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DemoAngularMaterialModule} from './demo-angular-material.modul';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DemoAngularMaterialModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('EcommerceWeb');
}