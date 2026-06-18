import { ApiProperty } from '@nestjs/swagger';

export class CreateMovieRequest {
  @ApiProperty({
    description: 'The title of the movie',
    example: 'The Dark Knight',
  })
  title: string;

  @ApiProperty({
    description: 'The release date of the movie',
    example: '2008-07-18',
    type: 'string',
  })
  releaseDate: Date;

  @ApiProperty({
    description: 'The poster of the movie',
    example: 'https://example.com/poster.jpg',
    type: 'string',
  })
  poster?: string;

  @ApiProperty({
    description: 'The actors of the movie',
    example: ['12345', '098431'],
    type: [String],
  })
  actorsId?: number[];
}
