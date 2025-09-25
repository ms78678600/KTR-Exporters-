import Logout from "./Logout"
import ProfileDetails from "./ProfileDetails"
import ProfileHeader from "./ProfileHeader"
import { useNavigate } from "react-router-dom"
import swal from 'sweetalert';
import useFetchProfile from "../../editProfile/hooks/useFetchProfile"

const UserProfilePage = () => {
    const navigate = useNavigate()
    const { isLoading, user } = useFetchProfile()

    const logout = () => {
        swal({
            title: "Are you sure you want to logout?",
            text: "You will need to log in again to access your account.",
            icon: "warning",
            buttons: ["Cancel", "Logout"],
            dangerMode: true,
        }).then((willLogout) => {
            if (willLogout) {
                swal("Logged out!", "You have been successfully logged out.", {
                    icon: "success",
                });

                localStorage.removeItem("accessToken");
                navigate("/login");
            } else {
                swal("Cancelled", "You're still logged in.", {
                    icon: "info",
                });
            }
        });
    }



    return (
        <>
            {
                isLoading ?
                    (<div className="flex justify-center items-center h-[200px]" >
                        < div className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" ></ div>
                    </div >)
                    :
                    (<div className="p-[20px] sm:mt-6">
                        <div className="max-w-[800px] mx-auto flex flex-col gap-6">
                         
                            <ProfileHeader user={user} />
                            <ProfileDetails />
                            <Logout logout={logout} />
                        </div>
                    </div>)
            }
        </>
    )
}

export default UserProfilePage