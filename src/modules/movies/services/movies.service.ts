/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { Movie } from '../../../models/movie.model';
import { DataSource, Repository } from 'typeorm';
import { TimeService } from '../../../services/time.service';
import { RatingsService } from '../../../services/ratings.service';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private readonly movieRepository: Repository<Movie>,

    @InjectDataSource()
    private readonly moviesDataSource: DataSource,
    private readonly timeService: TimeService,
    private readonly ratingsService: RatingsService,
  ) {}

  async findAll(
    page: number,
    per_page: number,
    year: number,
    genre: string,
  ): Promise<Movie[]> {
    const offset = (page - 1) * per_page;

    const { query: sqlStatement, params: sqlParams } = this.determineQuery(
      year,
      genre,
      offset,
      per_page,
    );

    const movieData: Movie[] = await this.moviesDataSource.manager.query(
      sqlStatement,
      sqlParams,
    );

    const result = movieData.map((movie) => {
      movie = this.cleanUpMovieDetails(movie);

      return movie;
    });
    return result;

    /* //Warning; This does not work well with large datasets
    return this.movieRepository.find({
      skip: offset,
      take: per_page,
    });*/
  }

  async findOne(id: number | string): Promise<Movie> {
    let movieId: number, movieDetails: Movie;
    if (typeof id === 'string' && isNaN(Number(id))) {
      movieDetails = this.cleanUpMovieDetails(
        (await this.movieRepository.findOneBy({
          title: id.toString(),
        })) as Movie,
      );
      movieId = movieDetails.movieId;
    } else {
      if (typeof id === 'string') {
        id = parseInt(id, 10);
      }
      movieDetails = this.cleanUpMovieDetails(
        (await this.movieRepository.findOneBy({
          movieId: id,
        })) as Movie,
      );
      movieId = id;
    }

    const ratings = await this.ratingsService.findByMovieId(movieId);
    const ratingsAverage =
      ratings.reduce((a, b) => a + b.rating, 0) / ratings.length;
    movieDetails = { ...movieDetails, ratingsAverage };
    return movieDetails;
  }

  async remove(id: number): Promise<void> {
    await this.movieRepository.delete(id);
  }

  async create(movieData: Movie): Promise<Movie> {
    const newItem = this.movieRepository.create(movieData);
    await this.movieRepository.save(newItem);
    return newItem;
  }

  cleanUpMovieDetails(movie: Movie): Movie {
    if (movie.genres && typeof movie.genres === 'string') {
      //TODO; Define Type
      movie.genres = JSON.parse(movie.genres);
    }

    if (
      movie.productionCompanies &&
      typeof movie.productionCompanies === 'string'
    ) {
      //TODO; Define Type
      movie.productionCompanies = JSON.parse(movie.productionCompanies);
    }

    movie.budget = this.timeService.formatToUSD(movie.Budget);
    delete movie.Budget;
    delete movie.status;

    return movie;
  }

  // This is ugly and there is probably a better way to do this but it works for now
  // till an better way to do paginated subqueries with TypeORM can be discovered
  determineQuery(
    year: number,
    genre: string,
    offset: number,
    per_page: number,
  ): { query: string; params: Array<any> } {
    let query = `SELECT movieId, imdbid, title, genres, releaseDate, budget as Budget from movies
        WHERE movieId not in (SELECT movieId from movies LIMIT ?) 
        LIMIT ?`;
    let params: Array<any> = [offset, per_page];
    const startDate = `${year}-01-01`;
    const endDate = `${year}-12-31`;

    if (genre && genre.length > 0 && year && year > 1800 && year < 2100) {
      query = `SELECT movieId, imdbid, title, genres, releaseDate, budget as Budget FROM movies as m1, json_each(m1.genres) as g1
        WHERE movieId not in 
          (SELECT movieId from movies m2,
            json_each(m2.genres) as g2 
          WHERE DATE(releaseDate) BETWEEN DATE(?) AND DATE(?) 
            AND json_extract(g2.value, '$.name')  = ? 
          LIMIT ?) 
        AND DATE(releaseDate) BETWEEN DATE(?) AND DATE(?)
        AND json_extract(g1.value, '$.name')  = ? 
        ORDER BY releaseDate DESC
        LIMIT ?`;
      params = [
        startDate,
        endDate,
        genre,
        offset,
        startDate,
        endDate,
        genre,
        per_page,
      ];
    } else if (year && year > 1800 && year < 2100) {
      query = `SELECT movieId, imdbid, title, genres, releaseDate, budget as Budget from movies
        WHERE movieId not in 
        (SELECT movieId from movies 
        WHERE DATE(releaseDate) BETWEEN DATE(?) AND DATE(?) 
        LIMIT ?) 
        AND DATE(releaseDate) BETWEEN DATE(?) AND DATE(?)
        ORDER BY releaseDate DESC
        LIMIT ?`;
      params = [startDate, endDate, offset, startDate, endDate, per_page];
    } else if (genre && genre.length > 0) {
      query = `SELECT movieId, imdbid, title, genres, releaseDate, budget as Budget FROM movies as m1, json_each(m1.genres) as g1
        WHERE movieId not in 
          (SELECT movieId from movies m2,
            json_each(m2.genres) as g2 
          WHERE json_extract(g2.value, '$.name')  = ? 
          LIMIT ?) 
        AND json_extract(g1.value, '$.name')  = ? 
        LIMIT ?`;
      params = [genre, offset, genre, per_page];
    }

    return { query, params };
  }
}
