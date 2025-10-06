import { Controller, Get, Param, Query } from '@nestjs/common';
import { MoviesService } from '../services/movies.service';
import { Movie } from 'src/models/movie.model';

@Controller('api/movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Get()
  async findAll(
    @Query('page') page: number = 1,
    @Query('per_page') per_page: number = 50,
    @Query('year') year: number = 0,
    @Query('genre') genre: string = '',
  ): Promise<Movie[]> {
    page = parseInt(page.toString(), 10);
    per_page = parseInt(per_page.toString(), 10);
    year = parseInt(year.toString(), 10);
    // Overwrite if go over 50, to avoid error
    if (!per_page || per_page > 50) {
      per_page = 50;
    }
    // Minimum page is 1
    if (!page || page < 1) {
      page = 1;
    }
    return this.moviesService.findAll(page, per_page, year, genre);
  }

  @Get('/:id')
  async findOne(@Param('id') id: number | string): Promise<Movie | null> {
    return this.moviesService.findOne(id);
  }
}
