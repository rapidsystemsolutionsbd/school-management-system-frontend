import { Button } from "@/components/common/buttons";
import Link from "next/link";

export default function page() {
  return (
    <div>
      <Link href="/test"> <Button > Components</Button></Link>
      <Link href="/admission"><Button> Admission</Button></Link>
    </div>
  )
}