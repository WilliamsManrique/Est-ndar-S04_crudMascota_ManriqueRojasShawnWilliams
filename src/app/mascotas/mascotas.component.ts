import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  edad: number | null;
}

@Component({
  selector: 'app-mascotas',
  standalone: true,  // si usas standalone
  imports: [CommonModule, FormsModule],
  templateUrl: './mascotas.component.html',
  styleUrls: ['./mascotas.component.css']
})
export class MascotasComponent {
  mascotas: Mascota[] = [
    { id: 1, nombre: 'Valery', especie: '🐱 Gato', edad: 10 }  // ejemplo inicial
  ];

  nuevaMascota: Mascota = {
    id: 0,
    nombre: '',
    especie: '',
    edad: null
  };

  editando = false;

  private getNextId(): number {
    return this.mascotas.length > 0 ? Math.max(...this.mascotas.map(m => m.id)) + 1 : 1;
  }

  guardar(): void {
    if (!this.nuevaMascota.nombre || !this.nuevaMascota.especie || !this.nuevaMascota.edad) {
      alert('Todos los campos son obligatorios');
      return;
    }
    if (this.nuevaMascota.edad <= 0) {
      alert('La edad debe ser mayor a 0');
      return;
    }

    if (this.editando) {
      const index = this.mascotas.findIndex(m => m.id === this.nuevaMascota.id);
      if (index !== -1) {
        this.mascotas[index] = { ...this.nuevaMascota };
      }
      this.limpiar();
    } else {
      const nuevoId = this.getNextId();
      this.mascotas.push({ ...this.nuevaMascota, id: nuevoId });
      this.limpiar();
    }
  }

  editar(mascota: Mascota): void {
    this.nuevaMascota = { ...mascota };
    this.editando = true;
  }

  eliminar(id: number): void {
    if (confirm('¿Eliminar esta mascota?')) {
      this.mascotas = this.mascotas.filter(m => m.id !== id);
      if (this.editando && this.nuevaMascota.id === id) {
        this.limpiar();
      }
    }
  }

  verDetalle(mascota: Mascota): void {
    alert(`📋 Detalle\nNombre: ${mascota.nombre}\nEspecie: ${mascota.especie}\nEdad: ${mascota.edad} años`);
  }

  limpiar(): void {
    this.nuevaMascota = {
      id: 0,
      nombre: '',
      especie: '',
      edad: null
    };
    this.editando = false;
  }

  trackById(index: number, mascota: Mascota): number {
    return mascota.id;
  }
}