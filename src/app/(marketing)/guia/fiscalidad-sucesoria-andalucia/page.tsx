import { AndalusiaGuide, andalusiaMetadata } from "@/features/fiscalidad/andalusia";

export const metadata = andalusiaMetadata("es");

export default function Page() {
  return <AndalusiaGuide locale="es" />;
}
