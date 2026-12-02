
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Pokemon {
  name: string;
  weight: number;
  sprites: {
    front_default: string | null;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  private apiUrl = 'https://pokeapi.co/api/v2/pokemon/';

  constructor(private http: HttpClient) {}

  buscarPokemon(termo: number | string): Observable<Pokemon> {
    const valor = String(termo).trim().toLowerCase();
    return this.http.get<Pokemon>(this.apiUrl + valor);
  }

}
