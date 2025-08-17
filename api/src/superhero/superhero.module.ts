import { Module } from '@nestjs/common';
import { SuperheroService } from './superhero.service';
import { SuperheroController } from './superhero.controller';
import { Superhero } from './entities/superhero.entity';
import { HeroImage } from './entities/hero-image.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  providers: [SuperheroService],
  controllers: [SuperheroController],
  imports: [TypeOrmModule.forFeature([Superhero, HeroImage])],
})
export class SuperheroModule {}