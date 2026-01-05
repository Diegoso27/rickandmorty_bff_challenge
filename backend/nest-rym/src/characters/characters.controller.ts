import { Controller, Get, Query } from '@nestjs/common';
import { CharactersService } from './characters.service';

@Controller()
export class CharactersController {

    constructor(
        private charactersService: CharactersService
    ) {

    }
    
    @Get('humanos')
    getHumanCharacters(
        @Query('page') page: number = 1,
        @Query('search') search?: string
    ) {
        return this.charactersService.getHumanCharacters(+page, search);
    }


}
