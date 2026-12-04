import { getCanonicalUrl } from "./site-url";

export const SOCIAL_IMAGE_PATH = "/og";
export const SOCIAL_IMAGE_ALT = "Henderson NV open houses this weekend with Dr. Jan Duffy, REALTOR®";

export function socialImageUrl(): string {
  return getCanonicalUrl(SOCIAL_IMAGE_PATH);
}
