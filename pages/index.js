import { useSession, signIn, signOut } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();

  if (!session) {
    return (
      <div>
        <h1>Welcome to Arata & Naya Finance</h1>
        <button onClick={() => signIn()}>Login</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Hello, {session.user.email}</h1>
      <button onClick={() => signOut()}>Logout</button>
    </div>
  );
}