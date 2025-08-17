import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Superhero } from './entities/superhero.entity'; 
import { HeroImage } from './entities/hero-image.entity'; 
import { CreateHeroDto } from './dto/create-hero.dto';
import { UpdateHeroDto } from './dto/update-hero.dto';
import { unlinkSync } from 'fs';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class SuperheroService {
  constructor(
    @InjectRepository(Superhero)
    private heroRepo: Repository<Superhero>,
    @InjectRepository(HeroImage)
    private imageRepo: Repository<HeroImage>,
  ) {}

  async createHero(dto: CreateHeroDto, files: Express.Multer.File[]) {
    const hero = this.heroRepo.create(dto);

    try {
      const savedHero = await this.heroRepo.save(hero);

      if (files && files.length > 0) {
        const images = files.map((file) =>
          this.imageRepo.create({
            url: file.filename,
            hero: savedHero,
          }),
        );
        await this.imageRepo.save(images);
        savedHero.images = images;
      }

      return savedHero;
    } catch (error) {
      if (files && files.length > 0) {
        for (const file of files) {
          const filePath = path.join(__dirname, '..', '..', 'uploads', file.filename);
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }
        }
      }
      throw new BadRequestException('Failed to create hero: ' + error.message);
    }
  }

  async updateHero(id: number, dto: UpdateHeroDto, files?: Express.Multer.File[]) {
  const hero = await this.heroRepo.findOne({
    where: { id },
    relations: ['images'],
  });

  if (!hero) {
    if (files && files.length > 0) {
      for (const file of files) {
        const filePath = path.join(__dirname, '..', '..', 'uploads', file.filename);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
    }
    throw new NotFoundException(`Hero with id=${id} not found`);
  }

  try {
    Object.assign(hero, dto);
    const updatedHero = await this.heroRepo.save(hero);

    if (files && files.length > 0) {
      const newImages = files.map((file) =>
        this.imageRepo.create({
          url: file.filename,
          hero: updatedHero,
        }),
      );
      await this.imageRepo.save(newImages);
      updatedHero.images.push(...newImages);
    }

    return updatedHero;
  } catch (error) {
    if (files && files.length > 0) {
      for (const file of files) {
        const filePath = path.join(__dirname, '..', '..', 'uploads', file.filename);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
    }
    throw new BadRequestException('Failed to update hero: ' + error.message);
  }
}

  async deleteHero(id: number) {
    const hero = await this.heroRepo.findOne({ where: { id }, relations: ['images'] });
    if (!hero) throw new NotFoundException('Hero not found');

    hero.images.forEach((img) => {
      try {
        unlinkSync(`./uploads/${img.url}`);
      } catch (err) {
        console.warn(`Failed to delete file ${img.url}`);
      }
    });

    await this.imageRepo.delete({ hero: { id } });
    await this.heroRepo.delete(id);

    return { message: 'Hero deleted' };
  }

  async getAllHeroes(page: number = 1, limit: number = 5) {
    const [heroes, total] = await this.heroRepo.findAndCount({
      relations: ['images'],
      skip: (page - 1) * limit,
      take: limit,
    });

    const formatted = heroes.map((hero) => ({
      id: hero.id,
      nickname: hero.nickname,
      image: hero.images[0]?.url || null,
    }));

    return {
      data: formatted,
      total,
      page,
      lastPage: Math.ceil(total / limit),
    };
  }

  async getHeroById(id: number) {
    const hero = await this.heroRepo.findOne({ where: { id }, relations: ['images'] });
    if (!hero) throw new NotFoundException('Hero not found');
    return hero;
  }

  async deleteHeroImage(imageId: number) {
    const image = await this.imageRepo.findOne({ where: { id: imageId } });
    if (!image) throw new NotFoundException('Image not found');

    try {
      const filePath = path.join(__dirname, '..', '..', 'uploads', image.url);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (err) {
    }

    await this.imageRepo.delete(imageId);
    return { message: 'Image deleted successfully' };
  }
}