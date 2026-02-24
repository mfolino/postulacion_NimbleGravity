const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";  // API


// Función GET
// Recibo solo el endpoint
export const getCandidate = async (endpoint) => {
    const res = await fetch(`${BASE_URL}${endpoint}`);

    if (!res.ok) {
        //console.log(res);   // Vemos el error
        throw new Error("Error obteniendo los datos del candidato");
    }

    return await res.json();
};

// Función GET
// Recibo solo el endpoint
export const getActivities = async (endpoint) => {
    const res = await fetch(`${BASE_URL}${endpoint}`);

    if (!res.ok) {
        //console.log(res);   // Vemos el error
        throw new Error("Error obteniendo actividades");
    }

    return await res.json();
};


// Función POST
// Recibo el endpoint, el body y el header
export const submitActivity = async (data, endpoint) => {
    /*console.log(data);
    console.log(endpoint);*/
    
    const res = await fetch(`${BASE_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        //console.log(res);   // Vemos el error
        throw new Error("Error en la inscripción");
    }

    return await res.json();
};