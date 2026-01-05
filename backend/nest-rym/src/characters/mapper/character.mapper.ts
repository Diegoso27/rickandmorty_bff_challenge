import {  HumanCharacterDto } from "src/characters/dto/human-character.dto";
import { RickAndMortyAPIResponse } from "../interfaces/rickandmortyapi.interface";

export class CharacterMapper {

    static apiResponseToEntity( data: RickAndMortyAPIResponse[]): HumanCharacterDto[] {
        
        return data.map( (character) => new HumanCharacterDto(
            character.id,
            character.name,
            character.origin.name,
            character.image,
            character.status,
        ))
    }
}