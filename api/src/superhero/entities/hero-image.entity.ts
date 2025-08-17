import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Superhero } from './superhero.entity';

@Entity()
export class HeroImage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  url: string;

  @ManyToOne(() => Superhero, (hero) => hero.images, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'superheroId' })
  hero: Superhero;
}