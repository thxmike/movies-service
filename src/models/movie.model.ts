import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
//import { Rating } from './rating.model';

@Entity('movies')
export class Movie {
  @PrimaryGeneratedColumn()
  //@OneToMany(() => Rating, (rating) => rating.movieId)
  movieId: number;

  @Column()
  imdbid: string;

  @Column()
  title: string;

  @Column({ name: 'overview', type: 'text' })
  description: string;

  @Column('simple-json')
  productionCompanies: string;

  @Column()
  releaseDate: string;

  @Column()
  Budget?: number;

  @Column()
  budget: string;

  @Column()
  revenue: number;

  @Column()
  runtime: number;

  @Column()
  language: string;

  @Column('simple-json')
  genres: string;

  @Column()
  status?: string;

  ratingsAverage?: number;
}
