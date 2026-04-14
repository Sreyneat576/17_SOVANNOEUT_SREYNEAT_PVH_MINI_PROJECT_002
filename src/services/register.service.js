
export const registerService = async (userData) => {
    const response = await fetch(`https://homework-api.noevchanmakara.site/api/v1/auths/register`, {
        method: "POST",
        headers: {
            "Content-Type" : "application/json",
        },
        body: JSON.stringify(userData),
    });

    const data = await response.json();
    return data;
}