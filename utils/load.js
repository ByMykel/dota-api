const RETRIES = 3;

const request = async (url, attempt = 1) => {
    try {
        const res = await fetch(url, { signal: AbortSignal.timeout(120000) });
        if (!res.ok) throw new Error(`Request failed with status ${res.status}: ${url}`);
        return res;
    } catch (error) {
        if (attempt === RETRIES) throw error;
        await new Promise(resolve => setTimeout(resolve, attempt * 1000));
        return request(url, attempt + 1);
    }
};

export const exists = async url =>
    (await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(30000) })).ok;

export const loadJson = async url => (await request(url)).json();
