import { HumanCharacterDto } from './human-character.dto';
import { PaginationInfoDto } from './pagination-info.dto';

export class GetHumansResponseDto {
  info: PaginationInfoDto;
  results: HumanCharacterDto[];
}