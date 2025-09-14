import {useEffect, useState} from "react";
import { useAppSelector} from "../../app/hooks.ts";
import {useUpdateUserMutation} from "../../features/api/accountApi.ts";

interface EditProfileProps {
    close:() => void
}

const EditProfile = ({close}: EditProfileProps) => {

    const user = useAppSelector((s) => s.user);
    const [firstName, setFirstName] = useState(user?.firstName ?? "");
    const [lastName, setLastName] = useState(user?.lastName ?? "");
    const [updateUser] = useUpdateUserMutation();



    useEffect(() => {
        setFirstName(user?.firstName ?? "");
        setLastName(user?.lastName ?? "");
    }, [user?.firstName, user?.lastName]);

    const handleClickOnSaveButton =async () => {
        await updateUser({login: user.login,firstName, lastName}).unwrap();
        close();
    }

        const handleClickClear = () => {
            setFirstName('');
            setLastName('');
        }
        return (
            <div>
                <label>Fitst Name :
                    <input type={'text'} onChange={e => setFirstName(e.target.value)} value={firstName}/>
                </label>
                <label>Last Name :
                    <input type={'text'} onChange={e => setLastName(e.target.value)} value={lastName}/>
                </label>
                <button onClick={handleClickOnSaveButton}>Save and Close</button>
                <button onClick={close}>Cancel</button>
                <button onClick={handleClickClear}>Clear</button>
            </div>
        );
    };

    export default EditProfile;