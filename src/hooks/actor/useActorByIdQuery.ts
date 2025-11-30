import { useQuery } from "@tanstack/react-query";
import { ActorService } from "@/services/actor/actor.service";
import type {Person} from "@/types/actor.type.ts";

export const useActorByIdQuery = (id?: string ) => {
    return useQuery({
        queryKey: ["person", id],
        queryFn: () => ActorService.getById(id!)
            .then(res => res.data as Person),
        enabled: !!id
    });
};
