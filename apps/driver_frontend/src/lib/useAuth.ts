import { useSelector } from "react-redux";

export function useAuth(){
    const token = useSelector((state: any)=> state.auth.token)
    // const userId = useSelector((state: any)=> state.auth.userId)

    return {
        isAuthenticated : !!token,
        token
    }
}


