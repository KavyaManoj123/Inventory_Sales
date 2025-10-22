import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getUnits, addUnit, deleteUnit } from '../Api/UnitApi';

// Hook to fetch units
export const useUnits = () => {
  return useQuery({
    queryKey: ['units'],
    queryFn: getUnits,
  });
};

// Hook to add a unit
export const useAddUnit = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: addUnit,
    onSuccess: () => queryClient.invalidateQueries(['units']),
  });
};

// Hook to delete a unit
export const useDeleteUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUnit,
    onSuccess: () => queryClient.invalidateQueries(['units']),
  });
};
