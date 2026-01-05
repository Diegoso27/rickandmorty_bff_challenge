export class HumanCharacterDto {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly origin: string,
    public readonly image: string,
    public readonly status: string,
  ) {}
}