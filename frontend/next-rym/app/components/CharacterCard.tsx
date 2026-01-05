
interface Props {
    image: string;
    name: string;
    status: string;
    origin: string;
};


export const CharacterCard = ({ image, name, status, origin }: Props) => {

    const getStatusImage = (status: string) => {
        switch (status) {
            case 'Alive':
                return '/alive.png';
            case 'Dead':
                return '/dead.png';
            default:
                return '/unknown.png';
        }
    };


    return (

        <article className="card">
            <div className="image-wrapper">
                <img
                    src={image}
                    alt={name}
                    className="card-image"
                />

                <img
                    src={getStatusImage(status)}
                    alt={status}
                    className="status-floating"
                />
            </div>

            <div className="card-body">
                <h3 className="card-title">{name}</h3>
                <p style={{ color: 'white', fontWeight: 'bold' }}>Origen: {origin}</p>
            </div>
        </article>
    )
}
