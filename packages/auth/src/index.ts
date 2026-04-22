export { supabase } from "./supabase";
export { getAuthRedirectURL } from "./utils";
export { TYPE_ICONS, TYPE_COLORS, PROFILE_TYPE_OPTIONS } from "./constants";
export { useAuth } from "./use-auth";
export { useGlobalProfile, useUserProfiles, useProfileTypes, useUserCategories } from "./use-profile";
export type { UserProfileWithType, CategorySummary } from "./use-profile";
export { default as Login } from "./Login";
export { default as Signup } from "./Signup";
export { default as ForgotPassword } from "./ForgotPassword";
export { default as ResetPassword } from "./ResetPassword";
export { default as Profile } from "./Profile";
export { default as Dashboard } from "./Dashboard";
export { default as AuthLayout } from "./AuthLayout";
export { UserMenu } from "./UserMenu";
export { useWallet } from "./use-wallet";
export { WalletView } from "./WalletView";
export { Pricing } from "./Pricing";
export { SUBSCRIPTION_PLANS, getBillingRules } from "@platform/config";

export { ProfileSwitcher } from "./ProfileSwitcher";
export { ProfileManager } from "./ProfileManager";
export { SocialAuth } from "./SocialAuth";
export { AuthProvider } from "./AuthProvider";
export { AuthSyncProvider } from "./AuthSyncProvider";
export { ProfileOnboarding } from "./ProfileOnboarding";
export { AvatarUpload } from "./AvatarUpload";

