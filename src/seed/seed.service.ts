import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pokemon } from '../pokemon/entities/pokemon.entity';
import { PokeResponse } from './interfaces/poke-response.interface';
import { AxiosAdapter } from 'src/common/adapters/axios.adapter';

@Injectable()
export class SeedService {
  private readonly axios: AxiosInstance = axios;

  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>,

    private readonly http: AxiosAdapter,
  ) {}

  async executeSeed() {
    // 1. Eliminar todos los registros existentes
    await this.pokemonModel.deleteMany({});

   
    const data  = await this.http.get<PokeResponse>('https://pokeapi.co/api/v2/pokemon?limit=10',);

    const pokemonToInsert:{name: string; no: number}[]=[];

    data.results.forEach(async ({name, url}) => {
      const segment = url.split('/');
      const no:number = +segment [segment.length - 2];
      
      pokemonToInsert.push({ name, no});
    })
      
    await this.pokemonModel.insertMany(pokemonToInsert);
    return 'seed executed';
    
      
      
  }
}