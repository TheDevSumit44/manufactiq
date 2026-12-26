import { UserRole, rolePermissions } from "./rolePermissions";

export type Permission = keyof typeof rolePermissions[UserRole];

export const checkPermission = (role: UserRole | undefined, permission: Permission): boolean => {
  if (!role) return false;
  return rolePermissions[role][permission] ?? false;
};

export const hasRole = (role: UserRole, ...roles: UserRole[]): boolean => {
  return roles.includes(role);
};

export const getRoleLabel = (role: UserRole): string => {
  const labels: Record<UserRole, string> = {
    operator: "Shop Floor Operator",
    engineer: "Manufacturing Engineer",
    admin: "System Administrator",
  };
  return labels[role];
};

export const getRoleColor = (role: UserRole): string => {
  const colors: Record<UserRole, string> = {
    operator: "bg-blue-100 text-blue-900",
    engineer: "bg-purple-100 text-purple-900",
    admin: "bg-red-100 text-red-900",
  };
  return colors[role];
};

export const getRoleBadgeColor = (role: UserRole): string => {
  const colors: Record<UserRole, string> = {
    operator: "bg-blue-50 border-blue-200",
    engineer: "bg-purple-50 border-purple-200",
    admin: "bg-red-50 border-red-200",
  };
  return colors[role];
};
