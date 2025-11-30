

export interface Person {
    id: number;
    name: string;
    birthday: string;
    biography: string;
    place_of_birth: string;
    popularity: number;
    profile_path: string;


}


export interface ActorSearchResponse {
    page: number;
    results: Person[];
    total_pages: number;
    total_results: number;
}
