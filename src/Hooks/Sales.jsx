import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getsaless, addsales, deletesales } from '../Api/SalesApi';

// Hook to fetch Saless
export const useSaless = () => {
  return useQuery({
    queryKey: ['Sales'],
    queryFn: getsaless,
  });
};

// Hook to add a Sales
export const useaddsales = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: addsales,
    onSuccess: () => queryClient.invalidateQueries(['Sales']),
  });
};

// Hook to delete a Sales
export const usedeletesales = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletesales,
    onSuccess: () => queryClient.invalidateQueries(['Sales']),
  });
};
