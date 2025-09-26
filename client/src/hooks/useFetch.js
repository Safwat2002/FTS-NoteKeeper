import { useEffect, useState } from "react";
import { ApiService } from "../api/ApiService";

export function useFetch(path) {

    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        ApiService.get(path).then(data => setData(data))
            .catch(err => setError(err.message || "Something Went Wrong"))
            .finally(() => setLoading(false))
    }, [path])

    useEffect(()=>console.log(data), [data])

    return [data, error, loading, setData]
}