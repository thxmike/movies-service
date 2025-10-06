import { Test, TestingModule } from '@nestjs/testing';
import { MoviesService } from './movies.service';
import { RatingsService } from '../../../services/ratings.service';
import { TimeService } from '../../../services/time.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Movie } from '../../../models/movie.model';
import { Rating } from '../../../models/rating.model';
import { MoviesController } from '../controllers/movies.controller';

describe('MoviesService', () => {
  let service: MoviesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: '.db/movies.db',
          entities: [Movie],
          synchronize: false,
        }),
        TypeOrmModule.forRoot({
          name: 'ratings',
          type: 'sqlite',
          database: '.db/ratings.db',
          entities: [Rating],
          synchronize: false,
        }),
        TypeOrmModule.forFeature([Movie]),
        TypeOrmModule.forFeature([Rating], 'ratings'),
      ],
      providers: [MoviesService, RatingsService, TimeService],
      controllers: [MoviesController],
    }).compile();

    service = module.get<MoviesService>(MoviesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // It should return a list of movies
  it('should return a list of movies', async () => {
    const movies = await service.findAll(1, 10, 0, '');
    expect(movies).toBeDefined();
    expect(movies.length).toBeGreaterThan(0);
  });

  //It should return a movie by id
  it('should return a movie by id', async () => {
    const movie = await service.findOne(2);
    expect(movie).toBeDefined();
    expect(movie.movieId).toBe(2);
  });

  //It should return a list of movies by year
  it('should return a list of movies by year', async () => {
    const movies = await service.findAll(1, 10, 1995, '');
    expect(movies).toBeDefined();
    expect(movies.length).toBeGreaterThan(0);
    movies.forEach((movie) => {
      expect(new Date(movie.releaseDate).getFullYear()).toBe(1995);
    });
  });

  //It should return a list of movies by title
  it('should return a list of movies by title', async () => {
    const movie = await service.findOne('Ariel');
    expect(movie).toBeDefined();
    expect(movie.title).toContain('Ariel');
  });

  // It should return a list of movies by genre
  it('should return a list of movies by genre', async () => {
    const movies: Movie[] = await service.findAll(1, 50, 0, 'Drama');
    expect(movies).toBeDefined();
    expect(movies.length).toBeGreaterThan(0);
    movies.forEach((movie) => {
      if (Array.isArray(movie.genres)) {
        expect(movie.genres).toEqual(
          // 1
          expect.arrayContaining([
            // 2
            expect.objectContaining({
              // 3
              name: 'Drama', // 4
            }),
          ]),
        );
      }
    });
  });
});
