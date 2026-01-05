interface HumanCharacter {
  id: number;
  name: string;
  origin: string;
  image: string;
  status: string;
}

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  nextPage: number | null;
  prevPage: number | null;
}

interface GetHumansResponse {
  info: PaginationInfo;
  results: HumanCharacter[];
}