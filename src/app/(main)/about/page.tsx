import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn more about Tasty Journal, our passion for cooking and our mission.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#f5f3eb]">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center md:py-28">
          <span className="text-sm font-semibold uppercase tracking-widest text-orange-600">
            Our story
          </span>

          <h1 className="mt-5 text-4xl font-bold text-emerald-950 md:text-6xl">
            About Tasty Journal
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-stone-600">
            We believe that good food brings people together.
            Our mission is to make everyday cooking simple,
            enjoyable and delicious.
          </p>
        </div>
      </section>

      {/* Our Mission */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div className="flex min-h-80 items-center justify-center rounded-3xl bg-orange-100">
          <span className="text-9xl">👨‍🍳</span>
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-orange-600">
            What we do
          </span>

          <h2 className="mt-4 text-3xl font-bold text-emerald-950 md:text-4xl">
            Making cooking accessible to everyone
          </h2>

          <p className="mt-6 leading-8 text-stone-600">
            Tasty Journal is a recipe platform created for people
            who love food and want to discover new dishes.
            Whether you are a beginner or an experienced cook,
            you can find inspiration here.
          </p>

          <p className="mt-4 leading-8 text-stone-600">
            We focus on practical recipes, accessible ingredients
            and clear instructions that help you prepare delicious
            meals without unnecessary complexity.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#f5f3eb]">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-orange-600">
              What matters to us
            </span>

            <h2 className="mt-4 text-3xl font-bold text-emerald-950 md:text-4xl">
              Our Values
            </h2>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            <article className="rounded-2xl bg-white p-8 text-center">
              <span className="text-5xl">🥕</span>

              <h3 className="mt-5 text-xl font-bold text-emerald-950">
                Fresh Ingredients
              </h3>

              <p className="mt-3 leading-7 text-stone-600">
                We appreciate simple, fresh ingredients
                and their natural flavors.
              </p>
            </article>

            <article className="rounded-2xl bg-white p-8 text-center">
              <span className="text-5xl">❤️</span>

              <h3 className="mt-5 text-xl font-bold text-emerald-950">
                Cooking with Love
              </h3>

              <p className="mt-3 leading-7 text-stone-600">
                Food is more than nutrition. It is a way
                to share happiness with others.
              </p>
            </article>

            <article className="rounded-2xl bg-white p-8 text-center">
              <span className="text-5xl">✨</span>

              <h3 className="mt-5 text-xl font-bold text-emerald-950">
                Simplicity
              </h3>

              <p className="mt-3 leading-7 text-stone-600">
                Good recipes should be understandable
                and accessible to everyone.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 text-center">
        <h2 className="text-3xl font-bold text-emerald-950 md:text-4xl">
          Ready to discover something delicious?
        </h2>

        <p className="mt-5 text-stone-600">
          Explore our collection and find your next favorite recipe.
        </p>

        <Link
          href="/recipes"
          className="mt-8 inline-block rounded-full bg-emerald-900 px-8 py-4 font-semibold text-white transition-colors hover:bg-emerald-800"
        >
          Explore Recipes →
        </Link>
      </section>
    </>
  );
}