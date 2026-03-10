import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Pokemon } from './entities/pokemon.entity';
import { Model } from 'mongoose';
import { PaginationDto } from 'src/common/pagination.dto';

@Injectable()
export class PokemonService {

  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>,
  ) {}

  async create(createPokemonDto: CreatePokemonDto) {
    // Convertir el nombre a minúsculas antes de guardar
    createPokemonDto.name = createPokemonDto.name.toLowerCase();
    
    try{
      // Insertar en la base de datos
    const pokemon = await this.pokemonModel.create(createPokemonDto);

    return pokemon;
    }catch(error){
      if(error.code ===11000){
        throw new BadRequestException(`El Pokemon existe en la db ${ JSON.stringify( error.keyValue)}`)
      }
      console.log(error);
      throw new BadRequestException(`No se puede crear un pokemon  - revise el log`)
    }
  }

  findAll( paginationDto:PaginationDto) {

    const { limit = 10, offset= 0} = paginationDto;
    return this.pokemonModel.find()
    .limit(limit)
    .skip(offset)
    .sort({
      no: 1
    })
    .select('-__v')
  }

  async findOne(no: number) {
    let pokemon: Pokemon;
    
    pokemon = await this.pokemonModel.findOne({ no }).select('-__v');
    
    if (!pokemon) {
      throw new NotFoundException(`Pokemon con número ${no} no encontrado`);
    }
    
    return pokemon;
  }

  async update(no: number, updatePokemonDto: UpdatePokemonDto) {
    if (updatePokemonDto.name) {
      updatePokemonDto.name = updatePokemonDto.name.toLowerCase();
    }
    
    const pokemon = await this.pokemonModel.findOneAndUpdate(
      { no },
      updatePokemonDto,
      { new: true }
    ).select('-__v');
    
    if (!pokemon) {
      throw new NotFoundException(`Pokemon con número ${no} no encontrado`);
    }
    
    return pokemon;
  }

  async remove(no: number) {
    const pokemon = await this.pokemonModel.findOneAndDelete({ no }).select('-__v');
    
    if (!pokemon) {
      throw new NotFoundException(`Pokemon con número ${no} no encontrado`);
    }
    
    return {
      message: 'Pokemon eliminado correctamente',
      pokemon
    };
  }
}
