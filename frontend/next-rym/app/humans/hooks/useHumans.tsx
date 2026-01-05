import { useEffect, useState } from "react";


export const useHumans = () => {

    const [characters, setCharacters] = useState<HumanCharacter[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [noResults, setNoResults] = useState(false);
    const [error, setError] = useState(false);

    const getHumans = async (): Promise<GetHumansResponse> => {
        const res = await fetch(
            `http://localhost:3000/humanos?page=${page}&search=${search}`,
        );
        return res.json();
    };

    const reset = () => {
        setCharacters([]);
        setPage(1);
        setHasMore(true);
    };


    const loadCharacters = async () => {
        if (loading || !hasMore) return;
        setLoading(true);
        try {
            const data = await getHumans();
            setError(false);
            if (data.results.length === 0 && page === 1) {
                setNoResults(true);
                setHasMore(false);
                return;
            }

            setCharacters(prev => [...prev, ...data.results]);

            if (!data.info.nextPage) {
                setHasMore(false);
            } else {
                setPage(prev => prev + 1);
            }
        } catch (error) {
            console.error(error);
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timeout = setTimeout(() => {
            reset();
            setNoResults(false); 
            loadCharacters();
        }, 500);

        return () => clearTimeout(timeout);
    }, [search]);


    return {
        characters,
        loading,
        hasMore,
        search,
        setSearch,
        loadCharacters,
        noResults,
        error
    };


};

