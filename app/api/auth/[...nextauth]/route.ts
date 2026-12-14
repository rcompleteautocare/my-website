import { liveServer, skipPreview } from "@/lib/production-server";
import { handlers } from "@/auth";
export const { GET, POST } = liveServer() ? handlers : { GET: skipPreview, POST: skipPreview };
