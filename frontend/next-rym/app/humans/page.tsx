'use client';

import { CharacterCard } from '../components/CharacterCard';
import { useHumans } from './hooks/useHumans';

export default function HumansPage() {

    const {
        characters,
        loading,
        hasMore,
        search,
        setSearch,
        loadCharacters,
        noResults,
        error
    } = useHumans();


    return (
        <main style={{ backgroundColor: 'black' }}>


            <div className="container">
                <h1>Personajes Humanos</h1>

                <input
                    type="text"
                    placeholder="Buscar personaje..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                    }}
                    className="search-input"
                />

                {error && (
                    <div className="error-box">
                        <h1>😵 Oops, algo salió mal</h1>
                        <h2>No pudimos conectarnos con el servidor</h2>

                       
                        <button className="customButton" onClick={loadCharacters}>
                            Reintentar
                        </button>
                    </div>
                )}

                {noResults && !loading && (
                    <p className="no-results">
                        No se encontraron personajes 👽
                    </p>
                )}


                <section className="grid">





                    {characters.map(human => (

                        <CharacterCard
                            key={human.id}
                            image={human.image}
                            origin={human.origin}
                            name={human.name}
                            status={human.status}
                        />
                    ))}

                </section>

                {!error && (
                    <button className='customButton' onClick={loadCharacters} disabled={loading || !hasMore}>
                        {loading
                            ? 'Cargando...'
                            : hasMore
                                ? 'Cargar más'
                                : 'No hay más'}
                    </button>
                )}
            </div>
        </main>
    );
}
