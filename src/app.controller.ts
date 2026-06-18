import { Body, Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
// import { StringToLowercasePipe } from './common/pipes/string-to-lowecase.pipe';
// import { AuthGuard } from './common/guards/auth.guards';
// import { UserAgent } from './common/decorators/user-agent.decorator';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // @UsePipes(StringToLowercasePipe)
  // @Post()
  // create(@Body('title') title: string) {
  //   return `Movie: ${title}`;
  // }

  // @UseGuards(AuthGuard)
  // @Get('@me')
  // getProfile(@UserAgent() userAgent: string) {
  //   return {
  //     id: 1,
  //     name: 'Daniil Sereda',
  //     email: 'daniil@sereda.com',
  //     userAgent,
  //   };
  // }
}
