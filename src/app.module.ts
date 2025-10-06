import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MoviesModule } from './modules/movies/movies.module';
import { Movie } from './models/movie.model';
import { Rating } from './models/rating.model';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return {
          type: 'sqlite',
          database: configService.get<string>('MOVIES_DB'), //'.db/movies.db',
          entities: [Movie],
          synchronize: false,
        };
      },
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      name: 'ratings',
      useFactory: (configService: ConfigService) => {
        return {
          type: 'sqlite',
          database: configService.get<string>('RATINGS_DB'), //'.db/ratings.db',
          entities: [Rating],
          synchronize: false,
        };
      },
    }),
    MoviesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
