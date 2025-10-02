import { useState, useEffect } from "react";
import ActressesCard from "./ActressesCard";

export default function ActressesList() {
    const [actresses, setActresses] = useState([])

    function fetchActresses() {
        window.axios.get("https://lanciweb.github.io/demo/api/actresses/")
            .then((res) => setActresses(res.data))
            .catch(error => alert(error))
    }

    useEffect(() => {
        fetchActresses()
    }
        , [])

        return (
        <div className="container">
            <h1>Lista di attrici</h1>
            <div className="actresses">
                {actresses.map((actress) => (
                    <ActressesCard
                        key={actress.id}
                        actress={actress}
                    />
                ))}
            </div>
        </div>
    );
}

