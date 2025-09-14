import {useState} from "react";
import {useChangePasswordMutation} from "../../features/api/accountApi.ts";
import {useAppSelector} from "../../app/hooks.ts";

interface ChangePasswordProps {
    close:() => void
}

const ChangePassword = ({close}: ChangePasswordProps) => {
    const [oldPassword, setOldPassword] = useState( "");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const user = useAppSelector(s => s.user);

    const [changePassword] = useChangePasswordMutation();

    const handleClickOnSaveButton = async() => {
        if(newPassword === confirmPassword) {
         await  changePassword({login: user.login, oldPassword, newPassword}).unwrap();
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