
import Image from "next/image";
import HeroImage from "../../../public/images/HeroImage.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";

export default function HeroSection() {
  return (
    <section className="flex items-center">
      <div className="grid w-full items-stretch md:grid-cols-2">

        <div className="bg-purple-200 pl-20 pr-10 py-10 text-center md:text-left">
          
          <div className="flex gap-2 w-fit px-6 items-center mb-4 my-6 p-2 rounded-full bg-soft-pink">
            <FontAwesomeIcon
              icon={faWandMagicSparkles}
              className="inline-block h-8 w-8 text-yellow-400"
            />
            <div className="text-purple font-semibold">Cute Accessories, Big Happiness</div>
          </div>

          <h1 className="text-5xl font-semibold text-purple sm:text-6xl lg:text-7xl">
            Little Accessories,
          </h1>
          <h1 className="text-5xl font-semibold text-purple sm:text-6xl lg:text-7xl">
            Big Joy
          </h1>

          <p className="mt-4 text-lg pr-10 font-medium text-purple sm:text-xl lg:text-2xl">
           Discover charming, handcrafted accessories made with love to add a little joy to your everyday style.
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

