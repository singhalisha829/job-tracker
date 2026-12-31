let accessToken: string | null = null;
// Holds the short-lived JWT in memory rather than localStorage, 
// reducing XSS persistence risk—at the cost of losing it on a full page reload 
// (which is why /auth/refresh exists).
let refreshing: Promise<boolean> | null = null;
// Tracks an active refresh attempt so multiple 401s happening at the same time 
// coalesce onto the same Promise<boolean>


export function setAccessToken(token: string | null) {
    accessToken = token;
}

export async function send<T>(path: string, options:RequestInit = {}): Promise<T> {
    const res = await fetch(`/api${path}`,{
        ...options,
        headers:{
            "Content-Type":"application/json",
            ...(accessToken && {Authorization: `Bearer ${accessToken}`})
        }
    });
    if(!res.ok){
        const body = await res.json().catch(()=>null);
        const fieldErrors = Object.entries(body?.errors?.fieldErrors ?? {})
        .map(([field, messages]) => `${field}: ${messages}`)
        .join();
        throw Object.assign(new Error(body?.message ?? (fieldErrors || "Request failed")), {status:res.status})
    }
    if(res.status === 204) return undefined as T;
    return res.json();
}

function refresh() {
    refreshing ??= send<{accessToken: string}>("/auth/refresh", { method:"POST"})
    .then((data) => { setAccessToken(data.accessToken);return true;})
    .catch(() => false)
    .finally(()=> {refreshing = null;})
    return refreshing;
}

export async function request<T>(path: string, options?: RequestInit): Promise<T> {
    try{
        return await send<T>(path, options);
    }catch(error){
        if((error as {status?: number}).status !== 401) throw error;
        if(!(await refresh())) {
            // eslint-disable-next-line @next/next/no-location-assign-relative-destination
            window.location.assign("/login");
            throw error;
        }
        return send<T>(path, options)
    }
}