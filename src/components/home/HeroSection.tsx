
import Image from "next/image";
import HeroImage from "../../../public/images/HeroImage.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";

export default function HeroSection() {
  return (
    <section className="flex items-center">
      <div className="grid w-full items-center md:grid-cols-2">

        <div className="bg-purple-200 pl-20 text-center md:text-left">
          <div className="flex gap-2 w-fit px-6 items-center mb-4 my-6 p-2 rounded-full bg-soft-pink">
            <FontAwesomeIcon
              icon={faWandMagicSparkles}
              className="inline-block h-8 w-8 text-yellow-400"
            />
            <div className="text-purple font-semibold">Cute Accessories, Big Happiness</div>
          </div>

          <h1 className="text-4xl font-bold text-purple sm:text-5xl lg:text-6xl">
            Welcome to Farié
          </h1>

          <p className="mt-4 text-lg text-purple sm:text-xl lg:text-2xl">
            Discover the beauty of nature with our handcrafted products.
          </p>

          <a
            href="#"
            className="mt-6 inline-block rounded bg-[#793C96] px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-plum"
          >
            Shop Now
          </a>
        </div>

        <div className="flex justify-center md:justify-end">
          <Image
            src={HeroImage}
            alt="Handcrafted Farié bracelets"
            className="h-auto w-full"
            priority
          />
        </div>

      </div>
    </section>
  );
}

