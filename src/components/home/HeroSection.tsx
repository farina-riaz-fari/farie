
import Image from "next/image";
import HeroImage from "../../../public/images/HeroImage.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWandMagicSparkles,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

export default function HeroSection() {
  return (
    <section className="flex items-center">
      <div className="grid w-full items-stretch md:grid-cols-2">

        {/* Left Content */}
        <div className="flex flex-col justify-center bg-purple-200 px-8 py-10 text-center md:pl-20 md:pr-10 md:text-left">

          {/* Badge */}
          <div className="my-6 mb-4 flex w-fit items-center gap-2 rounded-full bg-soft-pink px-6 p-2">
            <FontAwesomeIcon
              icon={faWandMagicSparkles}
              className="inline-block h-5 w-5 text-yellow-400"
            />
            <span className="font-semibold text-purple">
              Cute Accessories, Big Happiness
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-semibold text-purple sm:text-6xl lg:text-7xl">
            Little Accessories,
            <span className="block">Big Joy</span>
          </h1>

          {/* Description */}
          <p className="mt-4 pr-0 text-lg font-medium text-purple sm:text-xl lg:pr-10 lg:text-2xl">
            Discover charming, handcrafted accessories made with love to add
            a little joy to your everyday style.
          </p>

          {/* Buttons */}
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">

            <button className="mt-2 lg:mt-6 inline-block rounded-xl bg-[#793C96] px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-plum">
              <span className="flex items-center justify-center gap-2">
                Shop Now
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="h-5 w-5"
                />
              </span>
            </button>

            <button className="mt-2 lg:mt-6 inline-block rounded-xl border-2 border-purple bg-transparent px-6 py-3 text-lg font-semibold text-purple transition-colors hover:bg-plum hover:text-white">
              Explore Collection
            </button>

          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center bg-purple-200 md:justify-end">
          <Image
            src={HeroImage}
            alt="Handcrafted Farié bracelets"
            className="h-auto w-full"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 22%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 22%)",
            }}
            priority
          />
        </div>

      </div>
    </section>
  );
}

