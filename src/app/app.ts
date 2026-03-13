import { Component } from '@angular/core';
// reactive form imports
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  miFormulario: FormGroup;
  registros: any[] = [];            // almacenará los elementos CRUD
  editingIndex: number | null = null; // índice que estamos editando (null si ninguno)

  constructor(private fb: FormBuilder) {
    // formulario simple con tres campos
    this.miFormulario = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: [''],
      precio: [0, [Validators.required, Validators.min(0)]]
    });
  }

  /**
   * Guardar un nuevo registro o actualizar uno existente.
   * Si editingIndex es distinto de null hacemos update, de lo
   * contrario agregamos a la lista (Create + Update).
   */
  enviarDatos() {
    if (this.miFormulario.valid) {
      const valor = this.miFormulario.value;

      if (this.editingIndex !== null) {
        // update
        this.registros[this.editingIndex] = valor;
        this.editingIndex = null;
      } else {
        // create
        this.registros.push(valor);
      }

      // reset form
      this.miFormulario.reset({ nombre: '', descripcion: '', precio: 0 });
    }
  }

  /**
   * Cargar un registro en el formulario para edición
   */
  editarRegistro(idx: number) {
    const item = this.registros[idx];
    this.editingIndex = idx;
    this.miFormulario.setValue({
      nombre: item.nombre,
      descripcion: item.descripcion,
      precio: item.precio
    });
  }

  /**
   * Eliminar un registro de la lista (Delete)
   */
  borrarRegistro(idx: number) {
    this.registros.splice(idx, 1);
    // si estábamos editando este elemento, cancelar edición
    if (this.editingIndex === idx) {
      this.editingIndex = null;
      this.miFormulario.reset({ nombre: '', descripcion: '', precio: 0 });
    }
  }
}
