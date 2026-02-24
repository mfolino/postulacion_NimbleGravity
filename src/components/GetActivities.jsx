import { useEffect, useState } from "react";
import { getActivities, submitActivity } from "../services/api";
import {EndpointActivities, EndpointApply} from "../services/endpoints";

export default function ActivitiesList({ candidate }) {

    const [activities, setActivities] = useState([]);
    const [links, setLinks] = useState({}); // Guardamos links por actividad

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

    const handleLinkChange = (activityId, value) => {
        setLinks(prev => ({
            ...prev,
            [activityId]: value,
        }));
    };

    const handleSubmit = async (activityId) => {
        try {
            const candidateData = {
                uuid: candidate.uuid,
                jobId: activityId,
                candidateId: candidate.candidateId,
                repoUrl: links[activityId],
            };

            await submitActivity(candidateData, EndpointApply);

            alert("Inscripción enviada ✅");
        } 
        catch (error) {
            console.error(error);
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