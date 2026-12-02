import Link from "next/link";
import { headers } from "next/headers";

const NEW_SITE_URL = "https://global-moebius.vercel.app";

export default async function Home() {
  // This code also runs on the new site, so only show the notice on the old address.
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "";
  const showMovedNotice = host.split(":")[0].endsWith(".zeabur.app");

  if (showMovedNotice) {
    // Full-screen cover over the whole page, including the header.
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="moved-title"
        className="home-watercolor-bg fixed inset-0 z-[60] overflow-y-auto"
      >
        <div className="flex min-h-full items-center justify-center px-4 py-10 sm:px-6">
          <div className="w-full max-w-xl rounded-3xl border border-wood-200 bg-white/75 px-6 py-10 text-center shadow-sm backdrop-blur-sm sm:px-10 sm:py-14">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-sage-700">
              The Global Moebius Family
            </p>
            <h1
              id="moved-title"
              className="font-display text-3xl leading-tight text-wood-900 sm:text-4xl"
            >
              We&apos;ve moved to a new website!
            </h1>
            <p className="mt-5 text-wood-700">
              Please log in there with the same email and password. This old address will
              stop working soon.
            </p>
            <a
              href={NEW_SITE_URL}
              className="mt-8 inline-block rounded-full bg-sage-600 px-8 py-3 text-white transition-colors hover:bg-sage-700"
            >
              Go to the new website →
            </a>
            <p className="mt-4 text-sm text-wood-600">global-moebius.vercel.app</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="home-watercolor-bg relative overflow-hidden">
      <section className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-sage-700">
          The Global Moebius Family
        </p>
        <h1 className="font-display text-3xl leading-tight text-wood-900 sm:text-4xl md:text-5xl">
          A Place for the Moebius to get to know each other, to connect,
          <br className="hidden sm:inline" /> and to create our meaningful work together.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-wood-700">
          Every member of the Moebius community has a story, a purpose,
          unique GD, and a group they grew with. This is the home base —
          let&apos;s find each other, learn from each other, stay
          connected, and together, create our meaningful work.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/register"
            className="w-full rounded-full bg-sage-600 px-8 py-3 text-white hover:bg-sage-700 transition-colors sm:w-auto"
          >
            Join the family
          </Link>
          <Link
            href="/members"
            className="w-full rounded-full border border-wood-300 px-8 py-3 text-wood-800 hover:bg-wood-100 transition-colors sm:w-auto"
          >
            Browse members
          </Link>
        </div>
      </section>

      <section className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-3 sm:gap-8">
          <div className="rounded-2xl border border-wood-200 bg-white/60 p-6">
            <h2 className="font-display text-lg text-wood-800 mb-2">Register</h2>
            <p className="text-sm text-wood-600">
              Create your profile — your TTT group, your Life Purpose, and
              the GDs that shaped you.
            </p>
          </div>
          <div className="rounded-2xl border border-wood-200 bg-white/60 p-6">
            <h2 className="font-display text-lg text-wood-800 mb-2">Find</h2>
            <p className="text-sm text-wood-600">
              Search the directory by name, TTT group, or GD to find your
              potential partner.
            </p>
          </div>
          <div className="rounded-2xl border border-wood-200 bg-white/60 p-6">
            <h2 className="font-display text-lg text-wood-800 mb-2">Connect</h2>
            <p className="text-sm text-wood-600">
              Reach out directly through the contact details that members
              choose to share on their profile.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
