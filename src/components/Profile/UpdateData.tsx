import {useState} from "react";
import EditProfile from "./EditProfile.tsx";
import {UpdateMode} from "../../utils/constants.ts";
import ChangePassword from "./ChangePassword.tsx";

const UpdateData = () => {
    const [updateMode, setUpdateMode] = useState(UpdateMode.DEFAULT)

    switch (updateMode) {

        case UpdateMode.EDIT_PROFILE:
            return <EditProfile close = {() => setUpdateMode(UpdateMode.DEFAULT)}/>; //props на onClick
        case UpdateMode.CHANGE_PASSWORD:
            return <ChangePassword close = {() => setUpdateMode(UpdateMode.DEFAULT)}/>;
    }
    return (
        <div>
        <button onClick={() => setUpdateMode(UpdateMode.EDIT_PROFILE)}>Edit profile</button>
        <button onClick={() => setUpdateMode(UpdateMode.CHANGE_PASSWORD)}>Change password</button>
        </div>
    );
};

export default UpdateData;