import {useAppSelector} from "../../app/hooks.ts";

const ProfileData = () => {
    const user = useAppSelector(state => state.user);
    return (
        <div>
            <div>
                <h1>Welcome, {user.firstName} {user.lastName}</h1>
                <p><b>First name:</b> {user.firstName}</p>
                <p><b>Last Name:</b> {user.lastName}</p>
                <p><b>Login:</b> {user.login}</p>
                <ul><b>Roles:</b>
                    {user.roles.map(role => <li key={role}>{role}</li>)}
                </ul>


            </div>
        </div>
    );
};

export default ProfileData;