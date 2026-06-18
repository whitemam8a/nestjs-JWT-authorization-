import {
  Body,
  Controller,
  Get,
  HttpStatus,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { MovieService } from './movie.service';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateMovieRequest } from './dto/create-movie.dto';
import { MovieResponse } from './dto/movie.dto';

interface Movie {
  id: number;
  title: string;
}

const movies: Movie[] = [
  {
    id: 1,
    title: 'The Dark Knight',
  },
  {
    id: 2,
    title: 'The Dark Knight Rises',
  },
  {
    id: 3,
    title: 'The Dark Knight Returns',
  },
  {
    id: 4,
    title: 'The Dark Knight Dies',
  },
  {
    id: 5,
    title: 'The Dark Knight Lives',
  },
];

@ApiTags('Movie')
@Controller('movie')
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  @ApiOperation({
    summary: 'Get all movies',
    description: 'Get all movies from the database',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Movies were successfully found',
  })
  @Get()
  findAll() {
    return [
      {
        id: 1,
        title: 'The Dark Knight',
      },
      {
        id: 2,
        title: 'The Dark Knight Rises',
      },
    ];
  }

  @ApiOperation({
    summary: 'Get a movie by id',
    description: 'Get a movie by id from the database',
  })
  // @ApiResponse({
  //   status: HttpStatus.OK,
  //   description: 'Movie was successfully found',
  // })
  @ApiOkResponse({
    description: 'Movie was successfully found',
    type: MovieResponse,
    example: {
      id: 1,
      title: 'Pulp Fiction',
    },
  })
  @ApiNotFoundResponse({
    description: 'Movie was not found :)',
    example: {
      statusCode: HttpStatus.NOT_FOUND,
      message: 'Movie was not found',
      error: 'Not Found',
    },
  })
  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'The id of the movie',
    example: '1',
  })
  @Get(':id')
  findById(@Param('id', ParseIntPipe) id: number) {
    const movie = movies.find((movie: Movie) => movie.id === id);

    if (!movie) {
      throw new NotFoundException('Movie was not found');
    }

    return movie;
  }

  @ApiOperation({
    summary: 'Create a movie',
    description: 'Create a movie in the database',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Movie was successfully created',
    type: [MovieResponse],
  })
  @Post()
  create(@Body() dto: CreateMovieRequest) {
    return dto;
  }
}
