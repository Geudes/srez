import axios from 'axios'
import { authStorage } from '../../features/auth/models/auth-storage'

const baseURL = 'http://localhost:3008'

const axiosInstance = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json'
    }
})

axiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = authStorage.getAccess()

        if(accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`
        }

        return config
    }, (error) => Promise.reject(error)
)

export default axiosInstance