import { Test, TestingModule } from '@nestjs/testing';
import { MoviesController } from './movies.controller';
import { MoviesService } from '../services/movies.service';
import { RatingsService } from '../../../services/ratings.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Movie } from '../../../models/movie.model';
import { Rating } from '../../../models/rating.model';
import { TimeService } from '../../../services/time.service';

describe('MoviesController', () => {
  let controller: MoviesController;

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
      controllers: [MoviesController],
      providers: [MoviesService, RatingsService, TimeService],
    }).compile();

    controller = module.get<MoviesController>(MoviesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
