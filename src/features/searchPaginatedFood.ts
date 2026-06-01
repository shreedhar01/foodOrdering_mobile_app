import { api } from "@/lib/api";
import { PaginatedRecipeResponse } from "@/validations/getfoodByTags";
import { useInfiniteQuery } from "@tanstack/react-query";

export const useSearchPaginatedFood = (searchKey: string) => {
  return useInfiniteQuery({
    queryKey: ["search", searchKey],
    queryFn: async ({ pageParam = 0 }): Promise<PaginatedRecipeResponse> => {
      const response = await api.get("/search", {
        params: { q: searchKey, skip: pageParam, limit: 10 },
      });
      return response.data;
    },
    getNextPageParam: (lastPage) => {
      return lastPage.total === lastPage.skip ? undefined : lastPage.skip + 10;
    },
    initialPageParam: 0,
  });
};
