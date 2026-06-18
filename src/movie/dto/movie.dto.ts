import { ApiProperty } from '@nestjs/swagger';

export class MovieResponse {
  @ApiProperty({
    description: 'Movie id',
    example: '12345',
  })
  id: string;

  @ApiProperty({
    description: 'The title of the movie',
    example: 'The Dark Knight',
  })
  title: string;
}
