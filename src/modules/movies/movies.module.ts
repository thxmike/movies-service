import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Movie } from '../../models/movie.model';
import { MoviesService } from '../movies/services/movies.service';
import { MoviesController } from '../movies/controllers/movies.controller';
import { TimeService } from '../../services/time.service';
import { Rating } from '../../models/rating.model';
import { RatingsService } from '../../services/ratings.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Movie]),
    TypeOrmModule.forFeature([Rating], 'ratings'),
  ],
  providers: [MoviesService, RatingsService, TimeService],
  controllers: [MoviesController],
  //exports: [MoviesService, TimeService],
})
export class MoviesModule {}
