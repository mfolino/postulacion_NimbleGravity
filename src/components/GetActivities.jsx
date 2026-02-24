import { useEffect, useState } from "react";
import { getActivities, submitActivity } from "../services/api";
import {EndpointActivities, EndpointApply} from "../services/endpoints";


export default function ActivitiesList({ candidate }) {

    const [activities, setActivities] = useState([]);
    const [links, setLinks] = useState({}); // Guardamos el link al GitHub

    // Buscamos la postulaciones abiertas | Enviamos el endpoint correspondiente.
    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const data = await getActivities(EndpointActivities);
                setActivities(data);
            } 
            catch (error) {
                console.error(error);
            }
        };

        fetchActivities();
    }, []);

    // Seteamos el link al GitHub
    const handleLinkChange = (activityId, value) => {
        setLinks(prev => ({
            ...prev,
            [activityId]: value,
        }));
    };

    // Hacemos el submit| Enviamos los datos de la candidatura mas el endpoint
    const handleSubmit = async (activityId) => {
        try {
            const candidateData = {
                "uuid": candidate.uuid,
                "jobId": activityId,
                "candidateId": candidate.candidateId,
                "applicationId": candidate.applicationId,
                "repoUrl": links[activityId],
            };

            await submitActivity(candidateData, EndpointApply);

            alert("Inscripción enviada ✅");
        } 
        catch (error) {
            console.error(error);   // Mostramos el error
        }
    };

    return (
        <div>
            <h2>Actividades disponibles</h2>

            {activities.map(activity => (
            <div key={activity.id} style={{ marginBottom: "15px" }}>
                <p><strong>{activity.title}</strong></p>

                <input
                    type="text"
                    placeholder="Ingresar link"
                    value={links[activity.id] || ""}
                    onChange={(e) =>
                        handleLinkChange(activity.id, e.target.value)
                    }
                />

                <button onClick={() => handleSubmit(activity.id)}>Enviar solicitud</button>
            </div>
            ))}
        </div>
    );
}