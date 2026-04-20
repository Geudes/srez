import axiosInstance from "../../../shared/lib/axios-instance";

export class AuthApi {
    static async register(registerPayload) {
        const { data } = await axiosInstance.post('/auth/register', registerPayload)
        return data
    }

    static async login(loginPayload) {
        const { data } = await axiosInstance.post('/auth/login', loginPayload)
        return data
    }
}