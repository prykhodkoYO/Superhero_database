import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { HeroImage } from './hero-image.entity';

@Entity()
export class Superhero {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nickname: string;

  @Column()
  real_name: string;

  @Column({ type: 'text', nullable: true })
  origin_description?: string;

  @Column({ type: 'text', nullable: true })
  superpowers?: string;

  @Column({ nullable: true })
  catch_phrase?: string;

  @OneToMany(() => HeroImage, (image) => image.hero, { cascade: true })
  images: HeroImage[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}