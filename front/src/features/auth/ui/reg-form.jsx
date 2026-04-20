import * as yup from 'yup'
import {useForm} from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { AuthApi } from '../api/auth-api'
import { authStorage } from '../models/auth-storage'
import { useNavigate } from 'react-router'

const registerSchema = yup
    .object({
        name: yup.string().min(2, 'Name is too short').required('this field is required'),
        email: yup.string().email('Invalid Email').required('this field is required'),
        password: yup.string().min(6, 'Password is very easy').required('this field is required'),
    })
    .required()

    // const obj = {
    //     name: 'str',
    //     password: 'str',
    // }

    // const name = obj.name
    // const password = obj.password

    // const { name: username, password: obj2 = null } = obj

function RegForm() {

    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(registerSchema)
    })

    const registerHandle = async (data) => {
        try {
            const res = await AuthApi.register(data)
            authStorage.setAccess(res.accessToken)
            authStorage.setRefresh(res.refreshToken)
            authStorage.setUser(res.user)
        } finally {
            navigate('/auth/login')
        }
    }


    return (
        <form className="register-form" onSubmit={handleSubmit(registerHandle)} >
            <label>
                Name
                <input type="text" {...register('name')} />
                {errors.name && (<small>{errors.name.message}</small>)}
            </label>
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
    );
}

export default RegForm;