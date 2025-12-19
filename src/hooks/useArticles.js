import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getArticles, createArticle } from '../api/client';

export function useArticles() {
  return useQuery({
    queryKey: ['articles'],
    queryFn: getArticles,
    staleTime: 1000 * 60 * 5, // Cache data for 5 minutes (Performance!)
  });
}

export function useCreateArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createArticle,
    // Optimistic Update: Update UI immediately
    onMutate: async (newArticle) => {
      await queryClient.cancelQueries(['articles']);
      const previousArticles = queryClient.getQueryData(['articles']);

      // Mock a temporary update
      queryClient.setQueryData(['articles'], (old) => [
        { ...newArticle, id: Date.now(), created_at: new Date().toISOString() }, 
        ...(old || [])
      ]);

      return { previousArticles };
    },
    // If error, roll back to previous state
    onError: (err, newArticle, context) => {
      queryClient.setQueryData(['articles'], context.previousArticles);
      alert("Failed to save article!");
    },
    // Always refetch after success or error to ensure truth
    onSettled: () => {
      queryClient.invalidateQueries(['articles']);
    }
  });
}
