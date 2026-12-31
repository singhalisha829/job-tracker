"use client";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { login } from "@/features/auth/api";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

type LoginFields = {
    email: string;
    password: string;
}

function RegisteredNotice() {
    const searchParams = useSearchParams();
    if(searchParams.get("registered") !== "1") return "null";
    return <p role="status" className="text-sm text-green-600">Account created, please sign in.</p>
}

export default function LoginPage(){
    const [formFields, setFormFields] = useState<LoginFields>({
        email:"",
        password:""
    })
    const router = useRouter();
    const { mutate, isPending, error} = useMutation({
        mutationFn: login,
        onSuccess:() => router.replace("/dashboard")
    });
    return(
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="w-full md:w-md space-y-4">
                <h2 className="text-indigo-600 text-xl font-bold">JobTrack</h2>
                <h1 className="text-2xl font-bold">Sign In</h1>
                <Suspense fallback={null}>
                    <RegisteredNotice />
                </Suspense>
                <form className="space-y-4" onSubmit={(e)=>{
                    e.preventDefault();
                    mutate(formFields)
                }}>
                <Input label="Email" type="email" required value={formFields.email} onChange={(e)=>setFormFields({...formFields,email:e.target.value})}/>
                <Input label="Password" type="password" required value={formFields.password} onChange={(e)=>setFormFields({...formFields,password:e.target.value})}/>
                {error && <p role="alert" className="text-sm text-red-500">{error.message}</p>}
                <Button type="submit" disabled={isPending} className="w-full">{isPending ? "Signing in...":"Sign In"}</Button>
                <Button type="button" disabled={isPending} className="w-full" variant="secondary">Continue as Guest</Button>
                </form>
                <Link className="text-sm text-gray-500 hover:underline" href={"/register"}>New here? Create an account</Link>
            </Card>
        </div>
    )
}