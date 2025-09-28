'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type User = {
  username: string;
  email: string;
  createdAt: any;
};
export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('http://localhost:3001/logout', { method: 'POST', credentials: 'include' });
    router.push('/login');
  };

  useEffect(() => {
    const handle = async () => {
      const res = await fetch('http://localhost:3001/', { cache: 'no-store', credentials: 'include' });

      if (!res.ok) {
        router.push('/login');
      } else {
        const data = await res.json();
        console.log(data);
        setUser(data);
      }
    };
    handle();
  }, []);

  if (!user) return <p>Loading..</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-center">This is Logged in content</h1>
      <p>Name: {user?.username}</p>
      <p>Email: {user?.email}</p>
      <p>Created at: {new Date(user?.createdAt).toLocaleString()}</p>
      <div className="w-screen flex justify-center">
        <button onClick={handleLogout} className="mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:cursor-pointer hover:bg-blue-600">
          Logout
        </button>
      </div>
    </div>
  );
}
