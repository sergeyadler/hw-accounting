import {useState} from "react";
import EditProfile from "./EditProfile.tsx";
import {UpdateMode} from "../../utils/constants.ts";

const UpdateData = () => {
    const [updateMode, setUpdateMode] = useState(UpdateMode.DEFAULT)

    switch (updateMode) {

        case UpdateMode.EDIT_PROFILE:
            return <EditProfile close = {() => setUpdateMode(UpdateMode.DEFAULT)}/>; //props на onClick
        case UpdateMode.CHANGE_PASSWORD:
            return (  <div>
                <h3>Change password</h3>
                <p>Coming soon…</p>
                <button onClick={() => setUpdateMode(UpdateMode.DEFAULT)}>Back</button>
            </div>);
    }
    return (
        <div>
        <button onClick={() => setUpdateMode(UpdateMode.EDIT_PROFILE)}>Edit profile</button>
        <button onClick={() => setUpdateMode(UpdateMode.CHANGE_PASSWORD)}>Change password</button>
        </div>
    );
};

export default UpdateData;