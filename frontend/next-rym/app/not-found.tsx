import Image from 'next/image';

export default function NotFound() {
    return (
        <main style={{ backgroundColor: 'black'}}

        >
            <div 
                className="container"
                style={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '20px',
                }}>


                <h1>ERROR 404</h1>

                {/* Imagen */}
                <Image
                    src="/404.jpg"
                    alt="Página no encontrada"
                    width={300}
                    height={300}
                    priority
                />

                <h2 style={{ color: 'white' }}>Página no encontrada</h2>

                <a style={{ color: 'white', fontSize: 20 }} href="/humans">
                    Volver al inicio
                </a>
            </div>
        </main>
    );
}
