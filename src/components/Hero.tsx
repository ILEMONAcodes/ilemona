import { profile } from "@/data/profile";
import { ProfilePortrait } from "./ProfilePortrait";

export function Hero() {
  const [primaryRole] = profile.headline.split(" · ");

  return (
    <section className="container-custom w-full pb-12 pt-28 md:pb-16 md:pt-[106px]" aria-labelledby="hero-heading">
      <ProfilePortrait />
      <h1 id="hero-heading" className="hero-name mt-7 md:text-[42px]">
        Hey, I&apos;m {profile.name}.
      </h1>
      <p className="hero-role font-bold md:text-[42px]">{primaryRole}</p>
      <p className="hero-tagline max-w-[50ch] md:text-base">{profile.tagline}</p>
    </section>
  );
}
