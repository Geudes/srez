
export const authStorage = {
    setAccess: (token) => localStorage.setItem('accessToken', token),
    getAccess: () => localStorage.getItem('accessToken'),
    setRefresh: (token) => localStorage.setItem('refreshToken', token),
    getRefresh: () => localStorage.getItem('refreshToken'),
    setUser: (user) => localStorage.setItem('user', JSON.stringify(user)),
    getUser: () => {
        const userLocal = localStorage.getItem('user')

        if (userLocal) {
            return JSON.parse(userLocal)
        }

        return null
    },
    clear: () => {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        localStorage.removeItem('user')
    },
}