import { Injectable, BadRequestException } from '@nestjs/common';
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

  findOne(id: number) {
    return `This action returns a #${id} pokemon`;
  }

  update(id: number, updatePokemonDto: UpdatePokemonDto) {
    return `This action updates a #${id} pokemon`;
  }

  remove(id: number) {
    return `This action removes a #${id} pokemon`;
  }
}
