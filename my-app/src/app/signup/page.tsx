'use client';
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const SignupPage = () => {
    const router = useRouter();
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:3001/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: 'include',
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Signup failed');
            }

            router.push('/');

        } catch (error: any) {
            console.error("Error signing up:", error);
            alert(error.message);
        }
    };

    return (
        <div className=" flex justify-center items-center min-h-screen">
            <form className="mt-4 flex flex-col gap-4 w-1/3" onSubmit={handleSubmit}>
                <h1 className="text-center font-bold text-2xl">Signup</h1>
                <div>
                    <label htmlFor="username" className="block">Username:</label>
                    <input type="text" id="username" name="username" className="border p-2 w-full" onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="email" className="block">Email:</label>
                    <input type="email" id="email" name="email" className="border p-2 w-full" onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="password" className="block">Password:</label>
                    <input type="password" id="password" name="password" className="border p-2 w-full" onChange={handleChange} />
                </div>
                <button type="submit" className="mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:cursor-pointer hover:bg-blue-600">Sign Up</button>
                <Link href="/login" className="text-blue-500 hover:underline">Already have an account? Log in</Link>
            </form>
        </div>
    );
};

export default SignupPage;