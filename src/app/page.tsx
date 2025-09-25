"use client";

import {LuckyWheelPage} from "@/app/pages/lucky/lucky-wheel-page";
import {LuckyGridPage} from "@/app/pages/lucky/lucky-grid-page";
import dynamic from "next/dynamic";
import {useEffect, useState} from "react";
import LoginModal from "@/app/components/loginModel";
import RegisterModal from "@/app/components/register";

const StrategyArmoryButton = dynamic(async () => (await import("./components/StrategyArmory")).StrategyArmory)
const StrategyRuleWeightButton = dynamic(async () => (await import("./components/StrategyRuleWeight")).StrategyRuleWeight)
const MemberCardButton = dynamic(async () => (await import("./components/MemberCard")).MemberCard)
const SkuProductButton = dynamic(async () => (await import("./components/SkuProduct")).SkuProduct)


export default function Home() {
    const [refresh, setRefresh] = useState(0);
    const [authed, setAuthed] = useState(false);
    const [showRegister, setShowRegister] = useState(false);
    useEffect(() => {
        const t = localStorage.getItem("token");
        if (t) setAuthed(true);
    }, []);

    const handleRefresh = () => setRefresh(r => r + 1);
    const onLoginSuccess = () => setAuthed(true);

    // ➡️ 新增退出登录逻辑
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("username"); // 如果你保存了用户名，也一并清理
        setAuthed(false);
    };
    return (
        <>
            {/* 登录模态 */}
            {!authed && !showRegister && (
                <LoginModal
                    onSuccess={onLoginSuccess}
                    onRegisterClick={() => setShowRegister(true)}
                />
            )}

            {/* 注册模态 */}
            {!authed && showRegister && (
                <RegisterModal
                    onBackToLogin={() => setShowRegister(false)}
                />
            )}

            {/* 主体 */}
            <div
                className={`flex flex-col items-center justify-center min-h-screen bg-[#e7305e] ${!authed ? "pointer-events-none blur-sm" : ""}`}
                style={{ backgroundImage: "url('/background.svg')" }}
            >
                <header className="flex justify-between items-center w-full px-8 my-8">
                    <h1 className="text-4xl md:text-7xl font-bold text-gray-800" style={{ color: "white" }}>
                        营销平台 - 抽奖展示
                    </h1>

                    {authed && (
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                        >
                            退出登录
                        </button>
                    )}
                </header>

                <MemberCardButton allRefresh={refresh} />
                <StrategyArmoryButton />
                <SkuProductButton handleRefresh={handleRefresh} />

                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    <div className="w-full md:w-1/2 p-6 bg-white shadow-lg rounded-lg">
                        <div className="text-gray-700">
                            <LuckyWheelPage handleRefresh={handleRefresh} />
                        </div>
                    </div>
                    <div className="w-full md:w-1/2 p-6 bg-white shadow-lg rounded-lg">
                        <div className="text-gray-700">
                            <LuckyGridPage handleRefresh={handleRefresh} />
                        </div>
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    <StrategyRuleWeightButton refresh={refresh} />
                </div>

                <footer className="text-gray-600 text-center my-8" style={{ color: "white" }}>
                    本项目为 星球「码农会锁」第8个实战项目 <a href='https://gaga.plus' target='_blank' rel="noreferrer">https://gaga.plus</a> @小傅哥
                </footer>
            </div>
        </>
    );
}
