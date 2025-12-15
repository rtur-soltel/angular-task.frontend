import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TareaService, Tarea } from '../../services/tarea.service';

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-tareas.component.html',
  styleUrl: './lista-tareas.component.css'
})
export class ListaTareasComponent implements OnInit {
  tareas: Tarea[] = [];
  mostrarFormulario = false;
  cargando = false;
  filtro: 'todas' | 'pendientes' | 'completadas' = 'todas';

  nuevaTarea: Tarea = {
    titulo: '',
    descripcion: '',
    completada: false
  };

  constructor(private tareaService: TareaService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.cargarTareas();
  }

  cargarTareas(): void {
    this.cargando = true;
    console.log('Iniciando carga de tareas...');
    this.tareaService.obtenerTareas().subscribe({
      next: (tareas) => {
        console.log('Tareas recibidas:', tareas);
        this.tareas = tareas;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar tareas:', error);
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  obtenerTareasFiltradas(): Tarea[] {
    switch (this.filtro) {
      case 'pendientes':
        return this.tareas.filter((t) => !t.completada);
      case 'completadas':
        return this.tareas.filter((t) => t.completada);
      default:
        return this.tareas;
    }
  }

  crearTarea(): void {
    if (!this.nuevaTarea.titulo.trim()) {
      alert('Por favor, ingresa un título para la tarea');
      return;
    }

    this.cargando = true;
    this.tareaService.crearTarea(this.nuevaTarea).subscribe({
      next: () => {
        this.nuevaTarea = { titulo: '', descripcion: '', completada: false };
        this.mostrarFormulario = false;
        this.cargarTareas();
      },
      error: (error) => {
        console.error('Error al crear tarea:', error);
        alert('Error al crear la tarea. Verifica la conexión al servidor.');
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  marcarCompletada(tarea: Tarea): void {
    if (!tarea.id) return;

    this.cargando = true;
    this.tareaService.marcarCompletada(tarea.id).subscribe({
      next: () => {
        this.cargarTareas();
      },
      error: (error) => {
        console.error('Error al marcar tarea como completada:', error);
        this.cargando = false;
      }
    });
  }

  eliminarTarea(id?: number): void {
    if (!id) return;

    if (confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
      this.cargando = true;
      this.tareaService.eliminarTarea(id).subscribe({
        next: () => {
          this.cargarTareas();
        },
        error: (error) => {
          console.error('Error al eliminar tarea:', error);
          this.cargando = false;
        }
      });
    }
  }

  toggleFormulario(): void {
    this.mostrarFormulario = !this.mostrarFormulario;
    if (!this.mostrarFormulario) {
      this.nuevaTarea = { titulo: '', descripcion: '', completada: false };
    }
  }

  obtenerContadores(): { total: number; completadas: number; pendientes: number } {
    return {
      total: this.tareas.length,
      completadas: this.tareas.filter((t) => t.completada).length,
      pendientes: this.tareas.filter((t) => !t.completada).length
    };
  }

  cambiarFiltro(nuevoFiltro: string): void {
    this.filtro = nuevoFiltro as 'todas' | 'pendientes' | 'completadas';
  }
}
