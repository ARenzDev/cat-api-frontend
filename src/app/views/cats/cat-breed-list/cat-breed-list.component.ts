import { Component, OnInit } from '@angular/core';
import { CatBreedService } from '../../../services/cats/cat-breed.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cat-breed-list',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule
  ],
  templateUrl: './cat-breed-list.component.html',
  styleUrls: ['./cat-breed-list.component.scss'],
  providers: [CatBreedService],
})
export class CatBreedListComponent implements OnInit {
  breeds: any[] = [];
  selectedBreed: any = null;
  images: string[] = [];
  displayedColumns: string[] = ['name', 'origin', 'temperament', 'life_span'];
  searchQuery: string = '';
  loadingBreeds: boolean = false;
  loadingImages: boolean = false;
  errorMessage: string = '';

  constructor(private catService: CatBreedService) {}

  ngOnInit(): void {
    this.loadBreeds();
  }

  loadBreeds(): void {
    this.loadingBreeds = true;
    this.errorMessage = '';
    this.catService.getBreeds().subscribe({
      next: (data: any) => {
        this.breeds = data;
        this.loadingBreeds = false;
      },
      error: (error: any) => {
        this.errorMessage = 'Error al cargar las razas.';
        this.loadingBreeds = false;
        console.error('Error loading breeds:', error);
      }
    });
  }

  onBreedSelect(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const selectedValue = selectElement.value;

    if (!selectedValue) return;

    this.loadingImages = true;
    this.errorMessage = '';

    // Obtener información de la raza seleccionada
    this.catService.getImagesByBreedId(selectedValue).subscribe({
      next: (data: any[]) => {
        if (data && data.length > 0) {
          this.selectedBreed = data[0].breeds[0]; // Obtiene la información de la raza
          this.images = data.map(item => item.url); // Almacena las URLs de las imágenes
        }
        this.loadingImages = false;
      },
      error: (error: any) => {
        this.errorMessage = 'Error al cargar imágenes de la raza.';
        this.loadingImages = false;
        console.error('Error loading images:', error);
      }
    });
  }

  searchBreeds(): void {
    if (this.searchQuery) {
      this.loadingBreeds = true;
      this.errorMessage = '';
      this.catService.searchBreed(this.searchQuery).subscribe({
        next: (data: any) => {
          this.breeds = data;
          this.loadingBreeds = false;
        },
        error: (error: any) => {
          this.errorMessage = 'Error al buscar razas.';
          this.loadingBreeds = false;
          console.error('Error searching breeds:', error);
        }
      });
    } else {
      this.loadBreeds();
    }
  }

  clean(): void {
    this.loadBreeds();
  }
}
