import UpdateData from "./UpdateData.tsx";
import ProfileData from "./ProfileData.tsx";
import {useAppDispatch} from "../../app/hooks.ts";
import {clearUser} from "../../features/user/userSlice.ts";
import {clearToken} from "../../features/token/tokenSlice.ts";

const Profile = () => {
    const dispatch = useAppDispatch();
    const handleClickLogoutButton = ()=>{
        dispatch(clearToken())
        dispatch(clearUser())
    }
    return (
        <div>
            <ProfileData/>
            <button onClick={handleClickLogoutButton}>Log out
            </button>
            <UpdateData/>
        </div>
    );
};

export default Profile;