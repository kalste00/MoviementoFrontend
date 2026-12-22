import {useUser} from "../Hooks/useUser";
import type { User } from "../Types/User";
import {useNavigate} from "react-router-dom";
import {useState} from "react";

function Login() {
    return(
        <div>
            <link to="/Login">Login</link>
            <link to="/Register">Register</link>
            <link to="/ForgotPassword">Forgot password?</link>
        </div>
    )
} export default Login;