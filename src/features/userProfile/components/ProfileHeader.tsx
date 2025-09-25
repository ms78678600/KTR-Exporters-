import { Mail, Phone, Building2 } from "lucide-react";
import { Card } from "../../../components/ui/card";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "../../../components/ui/avatar";
import type { User } from "../../editProfile/hooks/useFetchProfile";

const ProfileHeader = ({ user }: { user: User | undefined | null }) => {
  if (!user) return null;

  return (
    <Card className="px-[20px] sm:px-8 py-6 shadow-md rounded-2xl border bg-white">
      <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
        <div className="flex flex-col items-center gap-3">
          <Avatar className="w-32 h-32 shadow-md border">
            <AvatarImage src={user.profile_pic || ""} alt={user.first_name} />
            <AvatarFallback className="bg-blue-950 text-white text-2xl">
              {user.first_name?.[0]}
              {user.last_name?.[0]}
            </AvatarFallback>
          </Avatar>
         
        </div>

        <div className="flex flex-col gap-6 flex-1 w-full">
          <div>
            <h2 className="text-2xl font-bold text-center md:text-start">
              {user.first_name} {user.last_name}
            </h2>
            <p className=" text-muted-foreground capitalize text-center md:text-start">
              {user.role}
            </p>
          </div>

          <div className="space-y-3">
            {user.company_name && (
              <div className="flex items-center gap-3 border-b pb-2">
                <Building2 size={18} className="text-blue-600" />
                <span className="text-gray-700">{user.company_name}</span>
              </div>
            )}
            <div className="flex items-center gap-3 border-b pb-2">
              <Mail size={18} className="text-blue-600" />
              <span className="text-gray-700 break-all">{user.email}</span>
            </div>
            <div className="flex items-center gap-3 border-b pb-2">
              <Phone size={18} className="text-blue-600" />
              <span className="text-gray-700">{user.phone_number}</span>
            </div>
          </div>

          {user?.bio && (
            <div>
              <h3 className=" font-semibold text-gray-600 mb-1">Bio</h3>
              <p className=" text-gray-700 leading-relaxed">
                {user.bio}
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ProfileHeader;
