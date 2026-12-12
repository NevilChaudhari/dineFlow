"use client";

import { useState } from "react";
import supabase from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function SignupPage() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSignup(e: React.FormEvent) {
        e.preventDefault();

        setLoading(true);
        setError("");

        const email = `${username}@supabase.com`

        const { error } = await supabase.auth.signUp({
            email,
            password,
        });

        const response = await fetch("/api/users/createUsers", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                username: username,
            }),
        });

        const result = await response.json();

        setLoading(false);

        if (error) {
            setError(error.message);
            return;
        }

        router.push("/dashboard");
        router.refresh();
    }

    return (
        <div>
            <h1>Create Account</h1>

            <form onSubmit={handleSignup}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button disabled={loading}>
                    {loading ? "Creating account..." : "Sign Up"}
                </button>

                {error && <p>{error}</p>}
            </form>
        </div>
    );
}