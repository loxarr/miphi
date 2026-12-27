import 'reflect-metadata'
import { BadRequestException, Body, Controller, Get, Injectable, Module, Post } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'

@Injectable()
class MoviesService {
  private readonly movies: { id: number, title: string }[] = []

  list() {
    return this.movies
  }

  create(value: unknown) {
    if (typeof value !== 'string' || !value.trim()) {
      throw new BadRequestException('Введите название фильма')
    }
    const movie = { id: this.movies.length + 1, title: value.trim() }
    this.movies.push(movie)
    return movie
  }
}

@Controller('movies')
class MoviesController {
  constructor(private readonly service: MoviesService) {}

  @Get()
  list() {
    return this.service.list()
  }

  @Post()
  create(@Body() body: { title?: unknown } | null) {
    return this.service.create(body?.title)
  }
}

@Module({ controllers: [MoviesController], providers: [MoviesService] })
class MoviesModule {}

@Module({ imports: [MoviesModule] })
class AppModule {}

async function start() {
  const app = await NestFactory.create(AppModule)
  await app.listen(3000, '127.0.0.1')
}
void start()
