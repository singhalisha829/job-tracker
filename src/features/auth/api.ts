import { send, setAccessToken } from "@/lib/tokenUtils"

export async function login(values: {email: string, password: string}) {
    const data = await send<{accessToken: string}>("/auth/login",{
        method:"POST", body: JSON.stringify(values)
    })
    setAccessToken(data.accessToken)
}   

export async function register(values: {name: string, email: string, password: string}) {
    await send("/auth/register",{method:"POST",body:JSON.stringify(values)});
    // await login(values); // registering doesn't log you in
}

export async function logout() {
    await send("/auth/logout", {method:"POST"});
    setAccessToken(null);
}