import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Dragonball } from '../../services/dragonball';
import { Personaje } from '../../interfaces/personaje';

@Component({
  selector: 'app-personajes',
  imports: [CommonModule, FormsModule],
  templateUrl: './personajes.html',
  styleUrl: './personajes.css'
})
export class Personajes implements OnInit {
  listaPersonajes: Personaje[] = [];
  razasDisponibles: string[] = [
    'Saiyan',
    'Human',
    'Namekian',
    'Frieza Race',
    'Android',
    'Majin',
    'God',
    'Angel',
    'Jiren Race',
    'Evil',
    'Nucleico',
    'Nucleico benigno',
    'Unknown'
  ];

  filtroNombre: string = '';
  filtroRaza: string = '';
  mostrarImagenes: boolean = true;

  constructor(
    private dbService: Dragonball,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarTodos();
  }

  cargarTodos(): void {
    this.dbService.getTodosLosPersonajes().subscribe({
      next: (respuesta) => {
        this.listaPersonajes = respuesta.items;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar todos los personajes:', err);
      }
    });
  }

  filtrarDesdeApi(): void {
    if (this.filtroNombre.trim() === '' && this.filtroRaza === '') {
      this.cargarTodos();
      return;
    }

    this.dbService.buscarPersonajesApi(this.filtroNombre, this.filtroRaza).subscribe({
      next: (resultados) => {
        this.listaPersonajes = resultados;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al filtrar personajes en la API:', err);
        this.listaPersonajes = [];
        this.cdr.detectChanges();
      }
    });
  }

  toggleImagenes(): void {
    this.mostrarImagenes = !this.mostrarImagenes;
  }
}