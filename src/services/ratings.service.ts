import { InjectRepository } from '@nestjs/typeorm';
import { Rating } from '../models/rating.model';
import { Repository } from 'typeorm';

export class RatingsService {
  constructor(
    @InjectRepository(Rating, 'ratings')
    private readonly ratingRepository: Repository<Rating>,
  ) {}

  async findByMovieId(movieId: number): Promise<Rating[]> {
    return this.ratingRepository.find({
      select: ['rating'],
      where: { movieId },
    });
  }
}
