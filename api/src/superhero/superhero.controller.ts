import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Delete,
  Put,
  Query,
  UploadedFiles,
  UseInterceptors,
  ParseIntPipe,
} from '@nestjs/common';
import { SuperheroService } from './superhero.service';
import { CreateHeroDto } from './dto/create-hero.dto';
import { UpdateHeroDto } from './dto/update-hero.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('heroes')
export class SuperheroController {
  constructor(private readonly heroesService: SuperheroService) {}

  @Post()
  @UseInterceptors(
    FilesInterceptor('images', 5, {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, uniqueSuffix + extname(file.originalname));
        },
      }),
    }),
  )
  createHero(@Body() dto: CreateHeroDto, @UploadedFiles() files: Express.Multer.File[]) {
    return this.heroesService.createHero(dto, files);
  }

  @Put(':id')
  @UseInterceptors(
    FilesInterceptor('images', 5, {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, uniqueSuffix + extname(file.originalname));
        },
      }),
    }),
  )
  updateHero(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateHeroDto,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.heroesService.updateHero(id, dto, files);
  }

  @Delete(':id')
  deleteHero(@Param('id', ParseIntPipe) id: number) {
    return this.heroesService.deleteHero(id);
  }

  @Get()
  getAllHeroes(@Query('page') page: number) {
    return this.heroesService.getAllHeroes(page);
  }

  @Get(':id')
  getHero(@Param('id', ParseIntPipe) id: number) {
    return this.heroesService.getHeroById(id);
  }

  @Delete('image/:imageId')
  deleteHeroImage(@Param('imageId', ParseIntPipe) imageId: number) {
    return this.heroesService.deleteHeroImage(imageId);
  }
}
