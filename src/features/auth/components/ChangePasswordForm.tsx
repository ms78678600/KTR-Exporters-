import "../../../styles/changePassword.css";
import SuccessModal from "../../../components/common/SuccessModal";
import PasswordInput from "./PasswordInput";
import { useChangePassword } from "../hooks/useChangePassword";

const ChangePasswordForm = () => {
  const {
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
  } = useChangePassword();

  return (
    <div className="change-password-card">
      <form onSubmit={handleSubmit} className="change-password-form">
        <div className="input-with-link">
          <PasswordInput
            placeholder="Current Password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            required
          />
          <div className="forgot-link-container">
            <button
              type="button"
              onClick={() => (window.location.href = "/forgot-password")}
              className="forgot-link"
            >
              Forgot Password?
            </button>
          </div>
        </div>

        <PasswordInput
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />

        <PasswordInput
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          className="save-btn flex items-center justify-center"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </form>

      {showSuccess && (
        <SuccessModal
          message="Your password has been changed successfully!"
          onClose={() => setShowSuccess(false)}
        />
      )}
    </div>
  );
};

export default ChangePasswordForm;
