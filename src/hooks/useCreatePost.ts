import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createPost } from '../api/posts';
import type { CreatePostInput } from '../types';
export function useCreatePost() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: CreatePostInput) =>
createPost(input.content, input.image),
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['posts'] });
    }
});
}