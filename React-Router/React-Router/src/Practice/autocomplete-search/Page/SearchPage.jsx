import React, { useCallback, useMemo, useState } from 'react'
import useDebounce from '../hooks/useDebounce'
import Searchbar from '../components/Searchbar';
import { searchList } from '../mock';

const SearchPage = () => {
    const [query, setQuery] = useState("");
    const { search } = useDebounce(query, 500);
    console.log(search);

    const filteredList = useMemo(() => {
        const filteredQuery = search?.toLowerCase();
        const results = search.trim() ? searchList.filter((item) => item?.name?.toLowerCase()?.includes(filteredQuery)) : []
        return results.length > 5 ? results.slice(0, 5) : results;
    }, [search]);

    const handleQueryChange = useCallback(e => {
        setQuery(e.target.value);
    }, [])

    const handleClear = useCallback(() => {
        setQuery("");
    }, [])

    return (
        <div>
            <Searchbar placeholder={"Search here"} onChange={handleQueryChange} value={query} onButtonClick={handleClear} />
            {
                search?.trim() && !filteredList.length ? <div className='flex-1 items-center justify-center'>
                    No results found!
                </div> : <div>
                    {
                        filteredList.map((item, idx) => (
                            <div key={item.id} >
                                <p>{item.name}</p>
                            </div>
                        ))
                    }
                </div>
            }
        </div>
    )
}

export default SearchPage