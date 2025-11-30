import {useQuery} from "@tanstack/react-query";
import {ActorService} from "@/services/actor/actor.service.ts";
import {type Person} from "@/types/actor.type.ts";


export const useActorQuery = (page: number = 1) => {
    return useQuery({
        queryKey: ["persons", page],
        queryFn: () =>
            ActorService.getALl(page)
                .then(res => res.data.results as Person[]),
    })
}