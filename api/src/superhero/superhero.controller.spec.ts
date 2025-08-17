import { Test, TestingModule } from '@nestjs/testing'
import { SuperheroController } from './superhero.controller'
import { SuperheroService } from './superhero.service'

describe('SuperheroController', () => {
  let controller: SuperheroController

  const mockService = {
    getAllHeroes: jest.fn(() => Promise.resolve({
      data: [],
      total: 0,
      page: 1,
      lastPage: 1
    })),
    getHeroById: jest.fn(() => Promise.resolve({
      id: 1,
      nickname: 'Test Hero',
      real_name: 'Test Name',
      origin_description: 'Test Origin',
      superpowers: 'Test Powers',
      catch_phrase: 'Test Phrase',
      images: []
    })),
    createHero: jest.fn(() => Promise.resolve({
      id: 1,
      nickname: 'New Hero',
      real_name: 'New Name',
      origin_description: 'New Origin',
      superpowers: 'New Powers',
      catch_phrase: 'New Phrase',
      images: []
    })),
    updateHero: jest.fn(() => Promise.resolve({
      id: 1,
      nickname: 'Updated Hero',
      real_name: 'Updated Name',
      origin_description: 'Updated Origin',
      superpowers: 'Updated Powers',
      catch_phrase: 'Updated Phrase',
      images: []
    })),
    deleteHero: jest.fn(() => Promise.resolve())
  }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SuperheroController],
      providers: [
        {
          provide: SuperheroService,
          useValue: mockService
        }
      ]
    }).compile()

    controller = module.get<SuperheroController>(SuperheroController)
  })

  it('should be defined', () => {
    expect(controller).toBeDefined()
  })

  it('should get all heroes', async () => {
    const result = await controller.getAllHeroes(1)
    
    expect(result).toBeDefined()
    expect(result.data).toEqual([])
    expect(result.total).toBe(0)
    expect(result.page).toBe(1)
    expect(mockService.getAllHeroes).toHaveBeenCalledWith(1)
  })

  it('should get one hero by id', async () => {
    const result = await controller.getHero(1)
    
    expect(result).toBeDefined()
    expect(result.id).toBe(1)
    expect(result.nickname).toBe('Test Hero')
    expect(mockService.getHeroById).toHaveBeenCalledWith(1)
  })

  it('should create a hero', async () => {
    const heroData = {
      nickname: 'New Hero',
      real_name: 'New Name',
      origin_description: 'New Origin',
      superpowers: 'New Powers',
      catch_phrase: 'New Phrase'
    }

    const result = await controller.createHero(heroData, [])
    
    expect(result).toBeDefined()
    expect(result.nickname).toBe('New Hero')
    expect(mockService.createHero).toHaveBeenCalledWith(heroData, [])
  })

  it('should update a hero', async () => {
    const updateData = {
      nickname: 'Updated Hero'
    }

    const result = await controller.updateHero(1, updateData, [])
    
    expect(result).toBeDefined()
    expect(result.nickname).toBe('Updated Hero')
    expect(mockService.updateHero).toHaveBeenCalledWith(1, updateData, [])
  })

  it('should delete a hero', async () => {
    await controller.deleteHero(1)
    
    expect(mockService.deleteHero).toHaveBeenCalledWith(1)
  })
})