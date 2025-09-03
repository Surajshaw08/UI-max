import React from 'react'
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";
import { SparklesCore } from "./ui/sparkles";
import { PinContainer } from "./ui/3d-pin";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { DirectionAwareHover } from "./ui/direction-aware-hover";

const Herosection = () => {
  const imageUrl =
    "https://images.unsplash.com/photo-1663765970236-f2acfde22237?q=80&w=3542&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  return (
    <div className="relative flex flex-col items-center justify-start w-full bg-white dark:bg-black min-h-screen">
      {/* Background grid */}
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:20px_20px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col lg:flex-row w-full max-w-7xl mx-auto pt-24 gap-8">
        {/* Left: Aceternity Hero */}
        <div className="flex-1 flex flex-col justify-start items-center lg:items-end mt-8">
          <div className="h-[34rem] w-full max-w-lg flex flex-col items-center justify-center overflow-hidden rounded-md shadow-lg bg-black">
            <h1 className="md:text-7xl text-3xl lg:text-8xl font-bold text-center text-white relative z-20">
              Aceternity
            </h1>
            <div className="w-[32rem] h-40 relative">
              <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
              <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
              <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
              <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

              <SparklesCore
                background="transparent"
                minSize={0.4}
                maxSize={1}
                particleDensity={1200}
                className="w-full h-full"
                particleColor="#FFFFFF"
              />

              <div className="absolute inset-0 w-full h-full [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
            </div>
          </div>
        </div>

        {/* Right: Parallax Grid */}
        <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-6 place-items-center">
          {/* Top-left: PinContainer */}
          <div className="w-full h-full flex items-center justify-center">
            <PinContainer
              title="/ui.aceternity.com"
              href="https://twitter.com/mannupaaji"
            >
              <div className="flex flex-col p-4 tracking-tight text-slate-100/50 w-[16rem] h-[14rem]">
                <h3 className="max-w-xs !pb-2 !m-0 font-bold text-base text-slate-100">
                  Aceternity UI
                </h3>
                <div className="text-base !m-0 !p-0 font-normal">
                  <span className="text-slate-500 ">
                    Customizable Tailwind CSS and Framer Motion Components.
                  </span>
                </div>
                <div className="flex flex-1 w-full rounded-lg mt-4 bg-gradient-to-br from-violet-500 via-purple-500 to-blue-500" />
              </div>
            </PinContainer>
          </div>
          {/* Top-right: 3D Card */}
          <div className="w-full h-full flex items-center justify-center">
            <CardContainer className="inter-var">
              <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-[16rem] h-[14rem] rounded-xl p-4 border">
                <CardItem
                  translateZ="50"
                  className="text-lg font-bold text-neutral-600 dark:text-white"
                >
                  Make things float in air
                </CardItem>
                <CardItem
                  as="p"
                  translateZ="60"
                  className="text-neutral-500 text-xs max-w-xs mt-2 dark:text-neutral-300"
                >
                  Hover over this card to unleash the power of CSS perspective
                </CardItem>
                <CardItem translateZ="100" className="w-full mt-2">
                  <img
                    src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop"
                    height="1000"
                    width="1000"
                    className="h-24 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                    alt="thumbnail"
                  />
                </CardItem>
                <div className="flex justify-between items-center mt-4">
                  <CardItem
                    translateZ={20}
                    as="a"
                    href="https://twitter.com/mannupaaji"
                    target="__blank"
                    className="px-2 py-1 rounded-xl text-xs font-normal dark:text-white"
                  >
                    Try now →
                  </CardItem>
                  <CardItem
                    translateZ={20}
                    as="button"
                    className="px-2 py-1 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
                  >
                    Sign up
                  </CardItem>
                </div>
              </CardBody>
            </CardContainer>
          </div>
          {/* Bottom-left: empty for parallax effect */}
          <div />
          {/* Bottom-right: DirectionAwareHover */}
          <div className="w-full h-full flex items-center justify-center">
            <div className="h-[14rem] w-[16rem] flex items-center justify-center">
              <DirectionAwareHover imageUrl={imageUrl}>
                <p className="font-bold text-lg">In the mountains</p>
                <p className="font-normal text-xs">$1299 / night</p>
              </DirectionAwareHover>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Herosection
