import React, { useReducer } from 'react'
import { GlobalContext } from '../context/global-context'
import { authStorage } from '../../features/auth/models/auth-storage'


const reducer = (state, action) => {
    switch (action.type) {
        case 'SET': 
            return state = action.payload

        case 'POST':
            return state = [...state, action.payload]
        

        case 'DELETE':
            return state.filter(el => el?.id !== action.payload)

        case 'PUT':
            return state.map(el => el.id === action.payload?.id ? {...el, ...action.payload} : el)
    
        default:
            return state;
    }
}

function GlobalProvider({children}) {

    const [user, setUser] = useState(() => {
        const userLocal = authStorage.getUser()
        return userLocal ? userLocal : null
    })
    const [spaces, spacesDispatch] = useReducer(reducer, [])

    const [booking, bookingDispatch] = useReducer(reducer, [])


    const value = {

    }

  return (
    <GlobalContext.Provider value={value}>
        {children}
    </GlobalContext.Provider>
  )
}

export default GlobalProvider