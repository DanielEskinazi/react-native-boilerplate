// Export API client and utilities
export { apiClient, mockApi, endpoints, ApiError } from './api';

// Export all query hooks
export {
  queryKeys,
  useUsers,
  useUser,
  useInfiniteUsers,
  useProfile,
  useUpdateProfile,
  useDeleteUser,
  useToggleUserStatus,
  usePrefetchUser,
} from './queries';

// Query client utilities
export const queryUtils = {
  // Clear all cache
  clearCache: (queryClient: any) => {
    queryClient.clear();
  },
  
  // Invalidate all queries
  invalidateAll: (queryClient: any) => {
    queryClient.invalidateQueries();
  },
  
  // Remove specific query
  removeQuery: (queryClient: any, queryKey: any[]) => {
    queryClient.removeQueries({ queryKey });
  },
  
  // Set query data
  setQueryData: (queryClient: any, queryKey: any[], data: any) => {
    queryClient.setQueryData(queryKey, data);
  },
};