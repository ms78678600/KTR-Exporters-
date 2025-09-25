import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { handleChangePassword } from "../../../utils/changepasswordHandler";
import api from "../../../lib/api";

export const useChangePassword = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const clearFields = () => {
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error, success } = handleChangePassword({
      oldPassword,
      newPassword,
      confirmPassword,
    });

    if (!success) {
      setError(error);
      return;
    }

    setError("");
    setLoading(true);

    try {
      await api.post("/auth/profile/change_password/", {
        old_password: oldPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });

      setShowSuccess(true);
      clearFields();
      setTimeout(() => {
        setShowSuccess(false);
        navigate("/");
      }, 2000);
    } catch (err: any) {
      let message = "Failed to change password.";
      if (err?.response?.data) {
        message =
          err.response.data.detail ||
          err.response.data.message ||
          err.response.data.error ||
          message;
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return {
    oldPassword,
    newPassword,
    confirmPassword,
    setOldPassword,
    setNewPassword,
    setConfirmPassword,
    error,
    loading,
    showSuccess,
    setShowSuccess,
    handleSubmit,
  };
};
