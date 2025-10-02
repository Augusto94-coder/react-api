export default function ActressesCard(props) {

    const { actress } = props;
    console.log("awards type:", typeof actress.awards, "awards value:", actress.awards);

    return (
        <div className="actress-card">

            <img
                src={actress.image}
                alt={actress.name}
                className="actress-image"
            />


            <div className="actress-content">
                <h2 className="actress-name">{actress.name}</h2>
                <p className="actress-info">
                    {actress.birth_year} - {actress.nationality}
                </p>
                <p className="actress-bio">{actress.biography}</p>


                <div className="actress-awards">
                    <h3>Riconoscimenti:</h3>

                    <p>{actress.awards || "Nessun riconoscimento disponibile"}</p>

                </div>
            </div>
        </div>
    );
}