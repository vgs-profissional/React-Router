import { useEffect } from "react";
import { useAuth } from "../../hooks/useAuth"
import { useNavigate } from "react-router";
import { Spinner } from "../Spinner";

export const ProtectedRoute = ({ children }) => {
    const { isLoading, isAuthenticated } = useAuth()
    const navigate = useNavigate()
    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            navigate('/auth/login')
        }
    }, [isLoading, isAuthenticated, navigate])
    if (isLoading) {
        return <Spinner />
    }
    if (!isAuthenticated) {
        return null
    }
    return children
}