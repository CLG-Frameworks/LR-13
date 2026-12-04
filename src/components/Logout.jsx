import "../assets/css/Logout.css";
import {logout, selectCurrentUser} from "../features/userSlice.js";
import {useDispatch, useSelector} from "react-redux";

export default function Logout() {

    const currentUser = useSelector(selectCurrentUser);

    const dispatch = useDispatch();
    const logoutHandler = (evt) => {
        evt.preventDefault();
        dispatch(logout())
    }

    return (
        <div className="logout">
            <h1>
                Welcome <span className="user__name">{ currentUser.name }</span>
            </h1>
            <button className="logout__button" onClick={(evt) => logoutHandler(evt)}>
                Logout
            </button>
        </div>
    );
}
