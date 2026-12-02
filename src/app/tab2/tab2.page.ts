
import { ChangeDetectorRef, Component, NgZone } from '@angular/core';
import { finalize } from 'rxjs';
import { Pokemon, PokemonService } from '../services/pokemon';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {

  pokemon: Pokemon | null = null;

  carregando = false;
  erro = '';

  constructor(
    private pokemonService: PokemonService,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  buscarOutroPokemon() {
    const id = Math.floor(Math.random() * 100) + 1;

    this.carregando = true;
    this.erro = '';
    this.pokemon = null;

    this.pokemonService.buscarPokemon(id)
      .pipe(finalize(() => {
        this.ngZone.run(() => {
          this.carregando = false;
          this.cdr.detectChanges();
        });
      }))
      .subscribe({
        next: (dados) => {
          this.ngZone.run(() => {
            this.pokemon = dados;
            this.erro = '';
            this.cdr.detectChanges();
          });
        },
        error: () => {
          this.ngZone.run(() => {
            this.erro = 'Erro ao buscar outro Pokémon. Tente novamente.';
            this.pokemon = null;
            this.cdr.detectChanges();
          });
        }
      });
  }

  get pesoKg(): number {
    return this.pokemon ? this.pokemon.weight / 10 : 0;
  }

}
