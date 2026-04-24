"use client"

import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation"
import useAuthStore from "@/store/authStore"

export default function Login() {
  const router = useRouter()
  const login = useAuthStore(state => state.login)
  const { register, handleSubmit, formState: { errors } } = useForm()

  function onSubmit(data) {
    if (data.email === "test@gmail.com" && data.password === "123456") {
      login("fake-jwt-token-abc123", { email: data.email, name: "Test User" })
      router.push("/dashboard")
    } else {
      alert("Sai email hoặc mật khẩu")
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-8 flex flex-col gap-6">

        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
            <span className="text-white text-xl font-bold">A</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Đăng nhập</h1>
          <p className="text-sm text-gray-400">Chào mừng trở lại!</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-600">Email</label>
            <input
              type="email"
              placeholder="test@gmail.com"
              {...register("email", { required: "Nhập email" })}
              className="p-3 rounded-xl border-2 border-gray-100 bg-gray-50 text-sm outline-none focus:border-blue-400 focus:bg-white transition-all"
            />
            {errors.email && <p className="text-red-400 text-xs">{errors.email.message}</p>}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-gray-600">Mật khẩu</label>
            <input
              type="password"
              placeholder="••••••••"
              {...register("password", { required: "Nhập mật khẩu" })}
              className="p-3 rounded-xl border-2 border-gray-100 bg-gray-50 text-sm outline-none focus:border-blue-400 focus:bg-white transition-all"
            />
            {errors.password && <p className="text-red-400 text-xs">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 rounded-xl text-sm transition-all shadow-lg hover:shadow-xl"
          >
            Đăng nhập
          </button>
        </form>

        <p className="text-center text-xs text-gray-400">
          Email: test@gmail.com | Pass: 123456
        </p>

      </div>
    </main>
  )
}