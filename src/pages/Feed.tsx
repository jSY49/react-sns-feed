import { useEffect, useRef } from 'react';
import { usePosts } from '../hooks/usePosts';
import PostCard from '../components/PostCard';
import PostForm from '../components/PostForm';
import type { Post } from '../types';
import styles from './Feed.module.css';
import PostForm from '../components/PostForm';

function Feed() {
    const{
        data,
        isLoading,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage
    } = usePosts();

    const observerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if(!observerRef.current || !hasNextPage) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if(entries[0].isIntersecting&& hasNextPage&&!isFetchingNextPage){
                    fetchNextPage();
                }
            },
            {
                threshold: 0.1
            }
        );

        observer.observe(observerRef.current);

        //컴포넌트 언마운트 시 감시 중단
        return() => observer.disconnect();
    },[fetchNextPage, hasNextPage, isFetchingNextPage]);

    //처음 로딩 중
    if(isLoading){
        return(
            <div className = {styles.loading}>
                <div className = {styles.spinner}></div>
                <p>로딩중....</p>
            </div>
        );
    }

    //에러 발생 
    if(error){
        return(
            <div className = {styles.error}>
                <p>포스트를 불러오는데 실패했습니다</p>
                <p className = {styles.errorMessage}>{error.message}</p>
            </div>
        );
    }

    return(
        <div className = {styles.feed}>
            <div className = {styles.header}>
                <h1>피드</h1>
            </div>

        {/* {포스트 작성폼} */}
        <PostForm />

        {/* {포스트 목록} */}
        <div className = {styles.posts}>
            {data?.pages.map((page, pageIndex) => (
                <div key = {pageIndex}>
                    {page.posts.map((post : Post) => (
                        <PostCard key = {post.id} post = {post} />
                    ))}
                </div>
            ))}
        </div>

        {hasNextPage && (
            <div ref = {observerRef} className = {styles.observer}>
                {isFetchingNextPage ? (
                    <div className = {styles.loadingMore}>
                        <div className = {styles.spinner}></div>
                        <p>더 불러오기</p>
                        </div>

                ) : (
                <button onClick = {() => fetchNextPage()} className={styles.loadMoreBtn}>더보기</button>
                )}
                </div>
        )}

        </div>
    );
    
}

export default Feed;