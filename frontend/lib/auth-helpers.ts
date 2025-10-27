import { ExtendedUser } from "@/types/auth";

export function getExtendedUser(user: any): ExtendedUser {
  return user as ExtendedUser;
}
