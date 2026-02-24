import { useState } from "react";
import GetCandidate from "./components/GetCandidate";
import ActivitiesList from "./components/GetActivities";

export default function App() {
  const [candidate, setCandidate] = useState(null);

  return (
    <div className="app-container">
      <h1>Postulaciones</h1>

      {!candidate ? (
        <GetCandidate onCandidateLoaded={setCandidate} />
      ) : (
        <ActivitiesList candidate={candidate} />
      )}
    </div>
  );
}