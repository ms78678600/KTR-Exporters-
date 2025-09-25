import { AiOutlineLogout } from "react-icons/ai";
import { Card } from "../../../components/ui/card";

const Logout = ({logout}:any) => {
    return (
        <Card role="button" onClick={logout} className="flex items-center gap-4 sm:text-lg px-4 py-3 rounded-lg flex-row cursor-pointer hover:bg-blue-950 hover:text-white">
            <AiOutlineLogout />
            <p>Logout</p>
        </Card>
    )
}

export default Logout