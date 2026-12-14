import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = 'http://192.168.18.9:3000/api';

async function getHeaders(extras = {}) {
    const token = await AsyncStorage.getItem('token');

    return {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...extras,
    }
}

async function request(path, options = {}) {
    const res = await fetch(`${BASE_URL}${path}`, {
        ...options,
        headers: await getHeaders(options.headers || {}),
    });
    
    if(!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Request error');
    }

    const contentType = res.headers.get('content-type') || "";
    if(contentType.includes('application/json')) {
        return res.json();
    }
    return null;
}

export const api = {
    get: (path) => request(path),
    post: (path, body) => request(path, { method: "POST", body: JSON.stringify(body)}),
    patch: (path, body) => request(path, { method: "PATCH", body: JSON.stringify(body)}),
    del: (path) => request(path, { method: "DELETE" }),
}