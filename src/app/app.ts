import { Component } from '@angular/core';
import { ListaTareasComponent } from './components/lista-tareas/lista-tareas.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaTareasComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
