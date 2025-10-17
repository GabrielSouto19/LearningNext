'use client';
import { useRouter } from "next/navigation";

export default function LoginButton() {
  const router = useRouter();

  function handleLogin() {
    // aqui você faria a lógica de login
    router.push("/profile"); // redireciona para /profile
  }

  return <button onClick={handleLogin}>Login</button>;
}
