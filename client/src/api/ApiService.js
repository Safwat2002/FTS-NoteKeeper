export const ApiService = {
    get: (path) => {
        return fetch(path).then(res => res.json())
    },

    post: (path, data) => {
        return fetch(path, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        }).then(res=>res.json())
    },

    put: (path, data) => {
        return fetch(path, {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        }).then(res=>res.json())
    },

    delete: (path) => {
        return fetch(path, {
            method: "DELETE",
            headers: {
                'Content-Type': 'application/json'
            }
        }).then(res=>res.json())
    }
}