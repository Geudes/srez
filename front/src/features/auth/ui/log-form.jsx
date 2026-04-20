import * as yup from 'yup'
import {useForm} from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { AuthApi } from '../api/auth-api'
import { authStorage } from '../models/auth-storage'
import { useNavigate } from 'react-router'

const loginSchema = yup
    .object({
        email: yup.string().email('Invalid Email').required('this field is required'),
        password: yup.string().min(6, 'Password is very easy').required('this field is required'),
    })
    .required()

function LogForm() {

    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(loginSchema)
    })

    const registerHandle = async (data) => {
        try {
            const res = await AuthApi.login(data)
            authStorage.setAccess(res.accessToken)
            authStorage.setRefresh(res.refreshToken)
            authStorage.setUser(res.user)
        } finally {
            navigate('/auth/login')
        }
    }



    return (
        <div>
            <form className="login-form" onSubmit={handleSubmit(registerHandle)} >
            <label>
                Email
                <input type="text" {...register('email')} />
                {errors.email && (<small>{errors.email.message}</small>)}
            </label>
            <label>
                Password
                <input type="password" {...register('password')} />
                {errors.password && (<small>{errors.password.message}</small>)}
            </label>
            <button>Зарегестрироваться</button>
        </form>
        </div>
    );
}

export default LogForm;