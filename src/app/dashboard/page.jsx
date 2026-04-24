"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import useAuthStore from "@/store/authStore"

export default function Dashboard() {
  const router = useRouter()
  const { user, logout } = useAuthStore()

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) router.push("/login")
  }, [])

  function handleLogout() {
    logout()
    router.push("/login")
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-sm text-gray-400">Bạn đã đăng nhập thành công</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 flex flex-col gap-2">
          <p className="text-sm text-gray-600">Xin chào, <span className="font-semibold text-blue-500">{user?.name}</span></p>
          <p className="text-xs text-gray-400">Email: {user?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold py-3 rounded-xl text-sm transition-all shadow-lg"
        >
          Đăng xuất
        </button>
      </div>
    </main>
  )
}