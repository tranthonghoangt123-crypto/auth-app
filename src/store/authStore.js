import { create } from "zustand"

const useAuthStore = create((set) => ({
  token: null,
  user: null,

  login: (token, user) => {
    localStorage.setItem("token", token)
    // Lưu thêm vào cookie để middleware đọc được
    document.cookie = `token=${token}; path=/`
    set({ token, user })
  },

  logout: () => {
    localStorage.removeItem("token")
    // Xóa cookie
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    set({ token: null, user: null })
  },
}))

export default useAuthStore