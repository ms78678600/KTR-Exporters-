import { useEffect, useState } from "react";
import api from "../../../lib/api";
import swal from "sweetalert";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "../utils/schema";
import toast from "react-hot-toast";

type Inputs = {
  first_name: string;
  last_name: string;
  email: string;
  company_name: string;
  phone_number: string;
  bio: string;
};
export type User = {
  user: string;
  company_name: string;
  email: string;
  first_name: string;
  id: number;
  last_name: string;
  phone_number: string;
  profile_pic: string | null;
  role: "customer" | "admin" | "manager" | string;
  bio: string;
};

const useFetchProfile = () => {
  const [user, setUser] = useState<User | null>();
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Inputs>({ resolver: zodResolver(profileSchema) });
  const navigate = useNavigate();

  useEffect(() => {
    const getProfile = async () => {
      try {
        setIsLoading(true);
        const { data } = await api.get(`/auth/profile/fetch_profile/`);
        reset({
          first_name: data?.first_name || "",
          last_name: data?.last_name || "",
          company_name: data?.company_name || "",
          email: data?.email || "",
          phone_number: data?.phone_number || "",
          bio: data?.bio || "",
        });
        setUser(data);
      } catch (error: any) {
        swal(error.response.data.message || "Failed To Fetch Profile Details ");
      } finally {
        setIsLoading(false);
      }
    };
    getProfile();
  }, [reset]);

  const handleSave = async (data: any) => {
    try {
      setIsUpdating(true);
      await api.put(`/auth/profile/edit_profile/`, data);
      toast.success("Profile Update Successfully");
      navigate("/profile");
    } catch (error: any) {
      swal(error.response.data.message || "Failed To Update Profile");
    } finally {
      setIsUpdating(false);
    }
  };
  return {
    handleSave,
    handleSubmit,
    register,
    errors,
    isLoading,
    user,
    isUpdating,
  };
};

export default useFetchProfile;
