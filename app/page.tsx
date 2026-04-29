import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Page() {
  return (
    <div className="bg-linear-to-br from-primary to-cyan-500">
      <div className="h-16 border-b border-white/30">
        <div className="mx-auto flex h-full max-w-7xl items-center">
          <Link href="/" className="text-2xl font-bold text-white">
            MiBank
          </Link>
          <div className="ml-auto flex gap-3">
            <Button
              asChild
              variant="outline"
              className="bg-transparent! text-white hover:text-white"
            >
              <Link href="/auth/login">Sign In</Link>
            </Button>
            <Button asChild variant="invert">
              <Link href="/auth/register">Create an Account</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl py-12 flex">
        <div className="basis-1/2">
          <h1 className="text-6xl text-white font-light uppercase">
            Your one smart bank for all purpose
          </h1>
          <p className="text-lg text-muted mt-5">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto commodi
            dolor exercitationem fuga id numquam quasi quia tenetur veritatis vitae!
          </p>
          <div className="mt-12 space-x-3">
            <Button asChild variant="outline" className="h-14 px-8 text-base text-white border-2 font-semibold">
              <Link href="/auth/register">
                Join our Platform <ArrowRight />
              </Link>
            </Button>
            <Button asChild className="h-14 px-8 text-base border-2 font-semibold">
              <Link href="/auth/register">
                Learn More <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}