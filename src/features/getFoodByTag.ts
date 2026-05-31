import { api } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export const useGetFoodByTag = (tag: string) => {
  return useQuery({
    queryKey: ["food", tag],
    queryFn: async () => {
      const response = await api.get(`/tag/${tag}`);
      return response.data.recipes
    },
    enabled: !!tag,
  });
};
