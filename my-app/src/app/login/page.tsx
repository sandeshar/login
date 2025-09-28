'use client';
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const LoginPage = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const router = useRouter();
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch("http://localhost:3001/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: 'include',
                body: JSON.stringify(formData),
            });
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }
            if (data) {
                console.log("Login successful, user ID:", data.id);
                router.push('/');
            }
        } catch (error) {
            console.error("Error logging in:", error);
        }
    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold text-center">Login</h1>
            <form className="mt-4 flex flex-col gap-4 w-1/3" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email" className="block">Email:</label>
                    <input type="email" id="email" name="email" className="border p-2 w-full" onChange={handleChange} />
                </div>
                <div>
                    <label htmlFor="password" className="block">Password:</label>
                    <input type="password" id="password" name="password" className="border p-2 w-full" onChange={handleChange} />
                </div>
                <button type="submit" className="mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:cursor-pointer hover:bg-blue-600">Login</button>
            </form>
            <Link href="/signup" className="mt-4 text-blue-500 hover:underline">Don't have an account? Sign up</Link>
        </div>
    );
};

export default LoginPage;