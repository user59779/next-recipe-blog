import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-auto bg-emerald-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <Link href="/" className="text-2xl font-bold">
            Tasty<span className="text-orange-400">.</span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-7 text-emerald-100/70">
            Delicious recipes, cooking inspiration and simple ideas
            to make every meal special.
          </p>
        </div>

        <div>
          <h2 className="mb-4 font-semibold">Explore</h2>

          <ul className="space-y-3 text-sm text-emerald-100/70">
            <li>
              <Link href="/recipes" className="hover:text-white">
                All Recipes
              </Link>
            </li>

            <li>
              <Link href="/categories" className="hover:text-white">
                Categories
              </Link>
            </li>

            <li>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-semibold">Get in touch</h2>

          <p className="text-sm leading-7 text-emerald-100/70">
            Have a question or a recipe idea?
            We would love to hear from you.
          </p>

          <Link
            href="/contact"
            className="mt-3 inline-block text-sm font-semibold text-orange-400 hover:text-orange-300"
          >
            Contact us →
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-5 text-center text-sm text-emerald-100/50">
          © {new Date().getFullYear()} Tasty Journal. All rights reserved.
        </div>
      </div>
    </footer>
  );
}