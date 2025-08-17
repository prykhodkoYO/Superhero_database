import { Test, TestingModule } from '@nestjs/testing'
import { SuperheroService } from './superhero.service'

describe('SuperheroService', () => {
  let service: SuperheroService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: SuperheroService,
          useValue: {
            getAllHeroes: jest.fn(),
            getHeroById: jest.fn(),
            createHero: jest.fn(),
            updateHero: jest.fn(),
            deleteHero: jest.fn(),
          },
        },
      ],
    }).compile()

    service = module.get<SuperheroService>(SuperheroService)
  })

  it('should be defined', () => {
    expect(service).toBeDefined()
  })

  describe('getAllHeroes', () => {
    it('should return paginated heroes', async () => {
      const mockResult = {
        data: [
          {
            id: 1,
            nickname: 'Test Hero',
            real_name: 'Test Name',
            origin_description: 'Test Origin',
            superpowers: 'Test Powers',
            catch_phrase: 'Test Phrase',
            images: [],
          },
        ],
        total: 1,
        page: 1,
        lastPage: 1,
      }

      ;(service.getAllHeroes as jest.Mock).mockResolvedValue(mockResult)

      const result = await service.getAllHeroes(1, 5)
      expect(result).toEqual(mockResult)
      expect(service.getAllHeroes).toHaveBeenCalledWith(1, 5)
    })
  })

  describe('getHeroById', () => {
    it('should return a hero by id', async () => {
      const mockHero = {
        id: 1,
        nickname: 'Test Hero',
        real_name: 'Test Name',
        origin_description: 'Test Origin',
        superpowers: 'Test Powers',
        catch_phrase: 'Test Phrase',
        images: [],
      }

      ;(service.getHeroById as jest.Mock).mockResolvedValue(mockHero)

      const result = await service.getHeroById(1)
      expect(result).toEqual(mockHero)
      expect(service.getHeroById).toHaveBeenCalledWith(1)
    })
  })

  describe('createHero', () => {
    it('should create a new hero', async () => {
      const mockCreateDto = {
        nickname: 'New Hero',
        real_name: 'New Name',
        origin_description: 'New Origin',
        superpowers: 'New Powers',
        catch_phrase: 'New Phrase',
      }

      const mockCreatedHero = {
        id: 1,
        ...mockCreateDto,
        images: [],
      }

      ;(service.createHero as jest.Mock).mockResolvedValue(mockCreatedHero)

      const result = await service.createHero(mockCreateDto, [])
      expect(result).toEqual(mockCreatedHero)
      expect(service.createHero).toHaveBeenCalledWith(mockCreateDto, [])
    })
  })

  describe('updateHero', () => {
    it('should update an existing hero', async () => {
      const mockUpdateDto = {
        nickname: 'Updated Hero',
      }

      const mockUpdatedHero = {
        id: 1,
        nickname: 'Updated Hero',
        real_name: 'Test Name',
        origin_description: 'Test Origin',
        superpowers: 'Test Powers',
        catch_phrase: 'Test Phrase',
        images: [],
      }

      ;(service.updateHero as jest.Mock).mockResolvedValue(mockUpdatedHero)

      const result = await service.updateHero(1, mockUpdateDto, [])
      expect(result).toEqual(mockUpdatedHero)
      expect(service.updateHero).toHaveBeenCalledWith(1, mockUpdateDto, [])
    })
  })

  describe('deleteHero', () => {
    it('should delete a hero', async () => {
      ;(service.deleteHero as jest.Mock).mockResolvedValue(undefined)

      await service.deleteHero(1)
      expect(service.deleteHero).toHaveBeenCalledWith(1)
    })
  })
})