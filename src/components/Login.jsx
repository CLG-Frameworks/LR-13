import {useState} from "react";
import "../assets/css/Login.css";
import {useDispatch} from "react-redux";
import {login} from "../features/userSlice.js";

export default function Login() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const dispatch = useDispatch();

    const submitHandler = (evt) => {
        evt.preventDefault();

        dispatch(
            login({
               name,
               email,
               password,
               loggedIn: true,
            })
        );
    };

    return (
        <div className="login">
            <form className="login__form" onSubmit={(evt) => submitHandler(evt)}>
                <h1>Login here</h1>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="submit__btn" type="submit">Log in</button>
            </form>
        </div>
    );
}
