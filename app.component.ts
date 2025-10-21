import { Component } from '@angular/core';
import { PokeapiService } from './service/pokeapi.service';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  nombrePokemon: string = '';
  pokemonInfo: any = null;
  error: string = '';

  constructor(private pokeapiService: PokeapiService) {}

  buscarPokemon() {
    if (!this.nombrePokemon.trim()) {
      this.error = 'Por favor ingresa un nombre válido.';
      this.pokemonInfo = null;
      return;
    }

    this.pokeapiService.obtenerPokemonPorNombre(this.nombrePokemon.toLowerCase()).subscribe({
      next: (data) => {
        this.pokemonInfo = data;
        this.error = '';
      },
      error: () => {
        this.error = 'No se encontró el Pokémon.';
        this.pokemonInfo = null;
      },
    });
  }
}