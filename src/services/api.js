const BASE_URL = "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";  // API


// Función GET
// Recibo solo el endpoint
export const getCandidate = async (endpoint) => {
    const res = await fetch(`${BASE_URL}${endpoint}`);

    if (!res.ok) 
        throw new Error("Error obteniendo usuario");

    return await res.json();
};

// Función GET
// Recibo solo el endpoint
export const getActivities = async (endpoint) => {
    const res = await fetch(`${BASE_URL}${endpoint}`);

    if (!res.ok) 
        throw new Error("Error obteniendo actividades");

    return await res.json();
};


// Función POST
// Recibo el endpoint, el body y el header
export const submitActivity = async (data, endpoint, header = {}) => {
    console.log(data);
    console.log(endpoint);
    console.log(header);
    /*const res = await fetch(`${BASE_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...header },
        body: JSON.stringify(data),
    });

    if (!res.ok) 
        throw new Error("Error en inscripción");

    return await res.json();*/
};