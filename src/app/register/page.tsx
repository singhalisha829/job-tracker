"use client";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { register } from "@/features/auth/api";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type RegisterFields = {
    name: string;
    email: string;
    password: string;
}

export default function RegisterPage(){
    const [formFields, setFormFields] = useState<RegisterFields>({
        name:"",
        email:"",
        password:""
    })
    const router = useRouter();
    const { mutate, isPending, error} = useMutation({
        mutationFn:register,
        onSuccess: ()=>router.replace('/login?registered=1')
    })
    return(
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="w-full md:w-md space-y-4">
                <h2 className="text-indigo-600 text-xl font-bold">JobTrack</h2>
                <h1 className="text-2xl font-bold">Register</h1>
                <form className="space-y-4" onSubmit={(e)=>{
                    e.preventDefault();
                    mutate(formFields)
                }}>
                <Input label="Name" required minLength={2} value={formFields.name} onChange={(e)=>setFormFields({...formFields,name:e.target.value})}/>
                <Input label="Email" type="email" required value={formFields.email} onChange={(e)=>setFormFields({...formFields,email:e.target.value})}/>
                <Input label="Password" type="password" required minLength={8} maxLength={72} value={formFields.password} onChange={(e)=>setFormFields({...formFields,password:e.target.value})}/>
                {error && <p role="alert" className="text-sm text-red-500">{error.message}</p>}
                <Button type="submit" disabled={isPending} className="w-full">{isPending?"Signing up...":"Sign Up"}</Button>
                <Button type="button" disabled={isPending} className="w-full" variant="secondary">Continue as Guest</Button>
                </form>
                <Link className="text-sm text-gray-500 hover:underline" href={"/login"}>Already have an account? Sign in</Link>
            </Card>
        </div>
    )
}