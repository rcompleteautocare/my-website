import MakeServicePage, { makeServiceMetadata } from "../components/MakeServicePage"; import { getMakeServicePage } from "@/lib/make-service-pages";
const slug = "chevrolet-transmission-repair-crown-point-in"; export const metadata = makeServiceMetadata(getMakeServicePage(slug)); export default function Page() { return <MakeServicePage slug={slug} />; }
