"use client";
import { useState } from "react";
import { useAuth } from "@/app/context/AuthContext";
const apiHostUrl = process.env.API_HOST_URL
type LoginModalProps = {
    onSuccess: () => void;
    onRegisterClick: () => void;
};

export default function LoginModal({ onRegisterClick, onSuccess }: LoginModalProps) {
    const { login } = useAuth();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState<string | null>(null);

    const submit = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        setErr(null);
        setLoading(true);

        try {
            const res = await fetch(`${apiHostUrl}/api/v1/raffle/login/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId: username, password }),
            });

            if (res.ok) {
                const data = await res.json();
                onSuccess();
                login(data.data, username);
            } else {
                const txt = await res.text();
                setErr(txt || "登录失败");
            }
        } catch (e) {
            setErr("无法连接后端或用户名密码错误");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <form onSubmit={submit} className="bg-white p-6 rounded shadow-md w-[360px]">
                <h2 className="text-xl font-semibold mb-4">登录</h2>

                <input
                    type="text"
                    placeholder="用户名"
                    className="border rounded px-3 py-2 w-full mb-3"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="密码"
                    className="border rounded px-3 py-2 w-full mb-3"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {err && <div className="text-red-500 text-sm mb-2">{err}</div>}

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-500 text-white py-2 px-4 rounded w-full mb-3"
                >
                    {loading ? "登录中..." : "登录"}
                </button>

                <div className="text-center">
                    <button
                        type="button"
                        onClick={onRegisterClick}
                        className="text-blue-600 hover:underline text-sm"
                    >
                        还没有账号？去注册
                    </button>
                </div>
            </form>
        </div>
    );
}
