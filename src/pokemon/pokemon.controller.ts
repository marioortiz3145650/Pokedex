import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, HttpCode, Query } from '@nestjs/common';
import { PokemonService } from './pokemon.service';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { Http2ServerRequest } from 'http2';
import { PaginationDto } from 'src/common/pagination.dto';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}


  @HttpCode( HttpStatus.OK )
  @Post()
  create(@Body() createPokemonDto: CreatePokemonDto) {
    return this.pokemonService.create(createPokemonDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    console.log({paginationDto});
    return this.pokemonService.findAll(paginationDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.pokemonService.findOne(+id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updatePokemonDto: UpdatePokemonDto) {
    return await this.pokemonService.update(+id, updatePokemonDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.pokemonService.remove(+id);
  }
}
