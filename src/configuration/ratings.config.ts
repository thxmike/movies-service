import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import path from 'path';
import { Rating } from 'src/models/rating.model';

const RatingsConfig: TypeOrmModuleOptions = {
  name: 'ratings',
  type: 'sqlite',
  database: path.join(__dirname, 'db', 'ratings.db'),
  entities: [Rating],
  synchronize: false,
};

export default RatingsConfig;
