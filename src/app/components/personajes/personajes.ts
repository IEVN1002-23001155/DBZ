import { Component, OnInit, ChangeDetectorRef, HostListener } from '@angular/core';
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

  // Variables para el botón de instalación PWA
  eventoInstalacion: any = null;
  mostrarBotonInstalar: boolean = false;

  constructor(
    private dbService: Dragonball,
    private cdr: ChangeDetectorRef
  ) {}

  // Captura el evento cuando el navegador detecta que la PWA es instalable
  @HostListener('window:beforeinstallprompt', ['$event'])
  onBeforeInstallPrompt(event: Event): void {
    event.preventDefault();
    this.eventoInstalacion = event;
    this.mostrarBotonInstalar = true;
    this.cdr.detectChanges();
  }

  // Oculta el botón automáticamente cuando termina de instalarse
  @HostListener('window:appinstalled')
  onAppInstalled(): void {
    this.mostrarBotonInstalar = false;
    this.eventoInstalacion = null;
    this.cdr.detectChanges();
  }

  async instalarPwa(): Promise<void> {
    if (!this.eventoInstalacion) {
      return;
    }
    this.eventoInstalacion.prompt();
    const resultado = await this.eventoInstalacion.userChoice;
    if (resultado.outcome === 'accepted') {
      this.mostrarBotonInstalar = false;
    }
    this.eventoInstalacion = null;
    this.cdr.detectChanges();
  }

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