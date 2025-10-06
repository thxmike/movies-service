// TODO: Seperate Configuration instead of in AppModule

import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Movie } from '../models/movie.model';
import path from 'path';

const MoviesConfig: TypeOrmModuleOptions = {
  name: 'movies',
  type: 'sqlite',
  database: path.join(__dirname, 'db', 'movies.db'), //'.db/movies.db',
  entities: [Movie],
  synchronize: false,
};

export default MoviesConfig;
