import { useEffect } from "react";
import { getCandidate } from "../services/api";
import { EndpointCandidate } from "../services/endpoints";

export default function GetCandidate({ onCandidateLoaded }) {

    useEffect(() => {
        const fetchCandidate = async () => {
            try {
                const data = await getCandidate(EndpointCandidate);
                onCandidateLoaded(data);
            } 
            catch (error) {
                console.error(error);
            }
        };

        fetchCandidate();
    }, [onCandidateLoaded]);

    return (
        <p>Cargando candidato...</p>
    );
}
