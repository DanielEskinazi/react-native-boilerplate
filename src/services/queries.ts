import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { apiClient, mockApi, endpoints } from './api';
import { User, ApiResponse, PaginatedResponse } from '@/types';

// Query keys for better cache management
export const queryKeys = {
  users: ['users'] as const,
  user: (id: string) => ['users', id] as const,
  posts: ['posts'] as const,
  post: (id: string) => ['posts', id] as const,
  profile: ['profile'] as const,
} as const;

// User-related queries
export const useUsers = (params?: { page?: number; limit?: number }) => {
  return useQuery({
    queryKey: [...queryKeys.users, params],
    queryFn: async (): Promise<PaginatedResponse<User>> => {
      // Mock implementation
      await mockApi.delay(800);
      
      const mockUsers: User[] = Array.from({ length: 10 }, (_, index) => ({
        id: `user-${index + 1}`,
        email: `user${index + 1}@example.com`,
        firstName: `User`,
        lastName: `${index + 1}`,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=user${index + 1}`,
        createdAt: new Date(Date.now() - index * 86400000).toISOString(),
        updatedAt: new Date().toISOString(),
      }));

      return mockApi.paginated(mockUsers, params?.page, params?.limit);
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useUser = (id: string) => {
  return useQuery({
    queryKey: queryKeys.user(id),
    queryFn: async (): Promise<ApiResponse<User>> => {
      // Mock implementation
      await mockApi.delay(500);
      
      const mockUser: User = {
        id,
        email: `user-${id}@example.com`,
        firstName: 'John',
        lastName: 'Doe',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date().toISOString(),
      };

      return mockApi.success(mockUser);
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
};

// Infinite query example for scrollable lists
export const useInfiniteUsers = () => {
  return useInfiniteQuery({
    queryKey: ['users', 'infinite'],
    queryFn: async ({ pageParam = 1 }): Promise<PaginatedResponse<User>> => {
      await mockApi.delay(800);
      
      const mockUsers: User[] = Array.from({ length: 20 }, (_, index) => ({
        id: `user-${pageParam}-${index + 1}`,
        email: `user${pageParam}${index + 1}@example.com`,
        firstName: `User`,
        lastName: `${pageParam}-${index + 1}`,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=user${pageParam}${index + 1}`,
        createdAt: new Date(Date.now() - index * 86400000).toISOString(),
        updatedAt: new Date().toISOString(),
      }));

      return mockApi.paginated(mockUsers, pageParam, 20, 200);
    },
    getNextPageParam: (lastPage) => {
      return lastPage.pagination.hasNextPage 
        ? lastPage.pagination.page + 1 
        : undefined;
    },
    initialPageParam: 1,
    staleTime: 1000 * 60 * 5,
  });
};

// Profile query
export const useProfile = () => {
  return useQuery({
    queryKey: queryKeys.profile,
    queryFn: async (): Promise<ApiResponse<User>> => {
      await mockApi.delay(500);
      
      const mockProfile: User = {
        id: 'current-user',
        email: 'john.doe@example.com',
        firstName: 'John',
        lastName: 'Doe',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=current-user',
        createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
        updatedAt: new Date().toISOString(),
      };

      return mockApi.success(mockProfile);
    },
    staleTime: 1000 * 60 * 10, // 10 minutes for profile
  });
};

// Mutation hooks
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (userData: Partial<User>): Promise<ApiResponse<User>> => {
      await mockApi.delay(1000);
      
      // Get current profile data
      const currentData = queryClient.getQueryData(queryKeys.profile) as ApiResponse<User>;
      const updatedUser = { ...currentData?.data, ...userData } as User;
      
      return mockApi.success(updatedUser, 'Profile updated successfully');
    },
    onSuccess: (data) => {
      // Update the profile cache
      queryClient.setQueryData(queryKeys.profile, data);
      
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: queryKeys.users });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (userId: string): Promise<ApiResponse<null>> => {
      await mockApi.delay(800);
      return mockApi.success(null, 'User deleted successfully');
    },
    onSuccess: (_, userId) => {
      // Remove user from cache
      queryClient.removeQueries({ queryKey: queryKeys.user(userId) });
      
      // Invalidate users list
      queryClient.invalidateQueries({ queryKey: queryKeys.users });
    },
  });
};

// Example of optimistic update
export const useToggleUserStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ userId, active }: { userId: string; active: boolean }) => {
      await mockApi.delay(500);
      return mockApi.success({ userId, active }, 'Status updated');
    },
    onMutate: async ({ userId, active }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: queryKeys.user(userId) });
      
      // Snapshot previous value
      const previousUser = queryClient.getQueryData(queryKeys.user(userId));
      
      // Optimistically update cache
      queryClient.setQueryData(queryKeys.user(userId), (old: any) => {
        if (!old?.data) return old;
        return {
          ...old,
          data: { ...old.data, active },
        };
      });
      
      return { previousUser };
    },
    onError: (err, variables, context) => {
      // Rollback on error
      if (context?.previousUser) {
        queryClient.setQueryData(queryKeys.user(variables.userId), context.previousUser);
      }
    },
    onSettled: (_, __, { userId }) => {
      // Always refetch after error or success
      queryClient.invalidateQueries({ queryKey: queryKeys.user(userId) });
    },
  });
};

// Custom hook for prefetching
export const usePrefetchUser = () => {
  const queryClient = useQueryClient();
  
  return (userId: string) => {
    queryClient.prefetchQuery({
      queryKey: queryKeys.user(userId),
      queryFn: async () => {
        await mockApi.delay(300);
        
        const mockUser: User = {
          id: userId,
          email: `user-${userId}@example.com`,
          firstName: 'John',
          lastName: 'Doe',
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userId}`,
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          updatedAt: new Date().toISOString(),
        };

        return mockApi.success(mockUser);
      },
      staleTime: 1000 * 60 * 5,
    });
  };
};