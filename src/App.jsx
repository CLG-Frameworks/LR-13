
import "./App.css";
import Login from "./components/Login.jsx";
import {useSelector} from "react-redux";
import {selectCurrentUser} from "./features/userSlice.js";
import Logout from "./components/Logout.jsx";

function App() {

    const currentUser = useSelector(selectCurrentUser);

    return (
        <div className="App">
            {currentUser ? <Logout /> : <Login />}
        </div>
    );

}

export default App;
