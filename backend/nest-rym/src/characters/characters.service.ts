import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { CharacterMapper } from 'src/characters/mapper/character.mapper';
import { RickAndMortyPaginatedAPIResponse } from './interfaces/rickandmortyapi.interface';
import { GetHumansResponseDto } from './dto/get-humans-response.dto';
import { HumanCharacterDto } from './dto/human-character.dto';

@Injectable()
export class CharactersService {

    constructor(private readonly http: HttpService) { }


    async getHumanCharacters(page = 1, search?: string): Promise<GetHumansResponseDto> {
        try {

            const url = search
                ? `https://rickandmortyapi.com/api/character?page=${page}&name=${search}`
                : `https://rickandmortyapi.com/api/character?page=${page}`

            const { data } = await firstValueFrom(
                this.http.get<RickAndMortyPaginatedAPIResponse>(url)
            );

            const response = data.results.filter(character => character.species === "Human")

            const humans: HumanCharacterDto[] = CharacterMapper.apiResponseToEntity(response);

            return {
                info: {
                    currentPage: page,
                    totalPages: data.info.pages,
                    nextPage: data.info.next ? page + 1 : null,
                    prevPage: data.info.prev ? page - 1 : null,
                },
                results: humans,
            };

        } catch (error) {
            return {
                info: {
                    currentPage: page,
                    totalPages: 0,
                    nextPage: null,
                    prevPage: null,
                },
                results: [],
            }
        }
    }

}
