// import {useEffect, useState} from "react";
//
// import {useLoginUserMutation} from "../../features/api/accountApi.ts";
// import {useNavigate} from "react-router";
//
// const SignIn = () => {
//     const [login, setLogin] = useState('');
//     const [password, setPassword] = useState('');
//     const [loginUser, {  isSuccess }] = useLoginUserMutation();
//     const navigate = useNavigate();
//
//     useEffect(() => {
//         if (isSuccess) navigate("/profile", { replace: true });
//     }, [isSuccess, navigate]);
//
//     const handleClickSignIn = async () => {
//         try {
//         await loginUser({ login, password }).unwrap();
//         } catch (err) {
//             console.error("Failed:", err);
//         }
//     };
//
//     const handleClickClear = () => {
//         setPassword("");
//         setLogin("");
//     }
//
//     return (
//         <div>
//             <label>Login:
//                 <input
//                     type={'text'}
//                     onChange={e => setLogin(e.target.value)}
//                     value={login}
//                 />
//             </label>
//             <label>Password:
//                 <input
//                     type={'password'}
//                     onChange={e => setPassword(e.target.value)}
//                     value={password}
//                 />
//             </label>
//             <button onClick={handleClickSignIn}>Sign In</button>
//             <button onClick={handleClickClear}>Clear</button>
//         </div>
//     );
// };
//
// export default SignIn;

import { useEffect, useState } from "react";
import { useLoginUserMutation } from "../../features/api/accountApi";
import {useNavigate} from "react-router";


const SignIn = () => {
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [loginUser, { isLoading, isSuccess, error }] = useLoginUserMutation();
    const navigate = useNavigate();

    useEffect(() => {
        if (isSuccess) navigate("/profile", { replace: true });
    }, [isSuccess, navigate]);

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await loginUser({ login: login.trim(), password }).unwrap();
    };

    const handleClickClear = () => {
        setPassword("");
        setLogin("");
    };

    return (
        <form onSubmit={onSubmit}>
            <label>
                Login:
                <input
                    type="text"
                    onChange={(e) => setLogin(e.target.value)}
                    value={login}
                    required
                />
            </label>

            <label>
                Password:
                <input
                    type="password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    required
                />
            </label>

            <button type="submit" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
            </button>
            <button type="button" onClick={handleClickClear} disabled={isLoading}>
                Clear
            </button>

            {"data" in (error ?? {}) && (
                <p style={{ color: "crimson" }}>Login failed</p>
            )}
        </form>
    );
};

export default SignIn;
