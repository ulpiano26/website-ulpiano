import { AndalusiaGuide, andalusiaMetadata } from "@/features/fiscalidad/andalusia";

export const metadata = andalusiaMetadata("ca");

export default function Page() {
  return <AndalusiaGuide locale="ca" />;
}
