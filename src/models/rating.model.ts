import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
//import { Movie } from './movie.model';

@Entity('ratings')
export class Rating {
  @PrimaryGeneratedColumn()
  ratingId: number;

  @Column()
  userId: number;

  @Column()
  //@ManyToOne(() => Movie, (movie) => movie.movieId)
  movieId: number;

  @Column()
  rating: number;

  @Column()
  timestamp: number;
}
