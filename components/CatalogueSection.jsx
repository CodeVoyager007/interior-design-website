"use client";
import Image from "next/image";
import { TbArrowNarrowRight } from "react-icons/tb";

export default function CatalogueSection() {
    const items = [
        {
            id: "01",
            catagory: "LIVING ROOM",
            title: "Modern Living Room",
            image: "/image/living.jpg",
            description: "A comfortable and stylish living room, perfect for relaxing with family and friends.",
        },
        {
            id: "02",
            catagory: "KITCHEN",
            title: "Sleek & Functional Kitchen",
            image: "/image/kitchen1.jpg",
            description: "A modern kitchen designed for efficiency and style, making cooking a pleasure.",
        },
        {
            id: "03",
            catagory: "BEDROOM",
            title: "Serene Bedroom Retreat",
            image: "/image/badroom.jpg",
            description: "A peaceful and calming bedroom that promotes rest and relaxation.",
        },
        {
            id: "04",
            catagory: "DINING ROOM",
            title: "Elegant Dining Area",
            image: "/image/drowing.jpg",
            description: "A sophisticated dining space perfect for hosting memorable dinners.",
        },
    ]

    return (
        <div className="container py-16">
            <div className="grid gap-8 divide-gray-300 dark:divide-gray-700 lg:divide-x lg:gap-0 lg:grid-cols-4 md:grid-cols-2">
            {items.map((item) => (
                <div key={item.id} className="relative overflow-hidden group">
                    <div>
                        <Image src={item.image} width={380} height={100} alt="" className="w-full " />
                    </div>
                    <div className="absolute top-0 p-8 m-12 bg-white bg-opacity-60 backdrop-blur dark:bg-gray-800 dark:bg-opacity-80">
                        <div className="flex justify-between pb-4 ">
                            <p className="text-sm">{item.catagory}</p>
                            <span className="text-sm ">{item.id}</span>
                        </div>
                        <a className="block text-xl font-semibold" href="">{item.title}</a>
                        <p className="py-4 text-gray-500 dark:text-gray-300">{item.description}</p>
                        <a className="inline-flex items-center font-medium dark:text-white" href="">See Details <TbArrowNarrowRight className="ml-2 text-xl " /></a>
                    </div>

                    <div className="inset-0 flex-col items-center justify-end hidden gap-32 pb-16 text-xl transition duration-300 ease-in-out border-b-2 md:flex md:absolute group-hover:translate-y-full md:border-b-0 bg-zinc-100 dark:bg-gray-900">
                        <p className="tracking-wider -rotate-90 ">{item.catagory} </p>
                        <span className="">
                            {item.id}
                        </span>

                    </div>
                </div>
            ))}
        </div>
        </div>
    )
}