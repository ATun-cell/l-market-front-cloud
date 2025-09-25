"use client";
import { useState } from "react";
const apiHostUrl = process.env.API_HOST_URL
export default function RegisterModal({ onBackToLogin }: { onBackToLogin: () => void }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [useDefaultPassword, setUseDefaultPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);


    const handleDefaultPassword = (checked: boolean) => {
        setUseDefaultPassword(checked);
        if (checked) {
            setPassword("admin");
            setConfirmPassword("admin");
        } else {
            setPassword("");
            setConfirmPassword("");
        }
    };

    const validate = () => {
        if (!username || username.length > 6) return "用户名必须填写，且不超过6字符";
        if (!useDefaultPassword) {
            if (!password || password.length > 6) return "密码必须填写，且不超过6字符";
            if (password !== confirmPassword) return "两次密码不一致";
        }
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const err = validate();
        if (err) {
            setError(err);
            return;
        }

        const res = await fetch(`${apiHostUrl}/api/v1/raffle/login/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId: username, password }),
        });

        if (res.ok) {
            alert("注册成功，请登录！");
            onBackToLogin();
        } else {
            setError("注册失败，请重试");
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-md rounded px-8 pt-6 pb-8 w-[360px]"
            >
                <h2 className="text-xl font-semibold mb-4">注册</h2>

                <label className="block text-sm mb-1">用户名</label>
                <input
                    type="username"
                    className="border rounded px-3 py-2 w-full mb-3"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="≤6字符"
                />

                <label className="block text-sm mb-1">密码</label>
                <input
                    type="password"
                    className="border rounded px-3 py-2 w-full mb-3"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={useDefaultPassword}
                />

                <label className="block text-sm mb-1">确认密码</label>
                <input
                    type="password"
                    className="border rounded px-3 py-2 w-full mb-3"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={useDefaultPassword}
                />

                <div className="flex items-center mb-4">
                    <input
                        type="checkbox"
                        id="useDefault"
                        checked={useDefaultPassword}
                        onChange={(e) => handleDefaultPassword(e.target.checked)}
                        className="mr-2"
                    />
                    <label htmlFor="useDefault" className="text-sm text-gray-700">
                        使用默认密码 (admin)
                    </label>
                </div>

                {error && <div className="text-red-600 mb-2 text-sm">{error}</div>}

                <button
                    type="submit"
                    className="bg-green-500 text-white py-2 px-4 rounded w-full mb-3"
                >
                    注册
                </button>

                <div className="text-center">
                    <button
                        type="button"
                        onClick={onBackToLogin}
                        className="text-blue-600 hover:underline text-sm"
                    >
                        已有账号？返回登录
                    </button>
                </div>
            </form>
        </div>
    );
}
