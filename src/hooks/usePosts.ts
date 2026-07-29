import { useQuery } from '@tanstack/react-query';
import { fetchPosts } from '../api/posts';

export function usePosts(){
    return useInfiniteQuery({
        queryKey: ['posts'],
        queryFn : ({pageParram = 1 }) =>fetchPosts(pageParram),
        getNextPageParam: (lastPage) => lastPage.nextPage,
        initialPageParam:1
    });
}