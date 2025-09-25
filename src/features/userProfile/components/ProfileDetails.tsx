import type { JSX } from "react";
import { FaRegUser } from "react-icons/fa";
import { MdOutlineLock } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { Card } from "../../../components/ui/card";

interface ProfileButtonProps {
  label: string;
  icon: JSX.Element;
  to: string;
}

const ProfileButton = ({ label, icon, to }: ProfileButtonProps) => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      className="flex gap-4 items-center sm:text-lg w-full px-4 py-3 transition-colors duration-200 hover:bg-blue-950 hover:text-white"
      aria-label={label}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};

const ProfileDetails = () => {
  return (
    <Card className="p-0 rounded-lg gap-0 overflow-hidden shadow space-y-2">
      <ProfileButton
        label="Profile Information"
        icon={<FaRegUser />}
        to="/profile/edit"
      />
      <ProfileButton
        label="Change Password"
        icon={<MdOutlineLock />}
        to="/profile/change-password"
      />
    </Card>
  );
};

export default ProfileDetails;
