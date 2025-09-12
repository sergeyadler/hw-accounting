import {useState} from "react";
import {useAppDispatch} from "../../app/hooks.ts";
import {changePassword} from "../../features/api/accountApi.ts";

interface ChangePasswordProps {
    close:() => void
}

const ChangePassword = ({close}: ChangePasswordProps) => {
    const dispatch = useAppDispatch();
    const [oldPassword, setOldPassword] = useState( "");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleClickOnSaveButton = () => {
        if(newPassword === confirmPassword) {
            dispatch(changePassword({oldPassword, newPassword}));
            close();
        }else {
            alert("Passwords do not match")
        }
    }

    const handleClickClear = () => {
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
    }
    return (
        <div>
            <label>Old Password ::
                <input type={'password'} onChange={e => setOldPassword(e.target.value)} value={oldPassword} />
            </label>
            <label>New Password :
                <input type={'password'} onChange={e => setNewPassword(e.target.value)} value={newPassword}/>
            </label>
            <label>Confirm Password :
                <input type={'password'} onChange={e => setConfirmPassword(e.target.value)} value={confirmPassword} />
            </label>

            <button onClick={handleClickOnSaveButton}>Save and Close</button>
            <button onClick={close}>Cancel</button>
            <button onClick={handleClickClear}>Clear</button>
            </div>
    );
};

export default ChangePassword;