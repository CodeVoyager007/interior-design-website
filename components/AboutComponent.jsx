import Image from "next/image";

export default function AboutComponent() {
    return (
        <div className="container py-16">
            <div className="flex items-center justify-between pb-4">
                <a className="py-4 text-3xl font-extrabold leading-tight text-gray-800 dark:text-white lg:text-5xl" href="">About Our Design Studio</a>
                <p className="tracking-wider text-gray-400 dark:text-gray-300">Our Philosophy</p>
            </div>
            <div className="grid lg:grid-cols-2 place-items-center ">
                <div>
                    <Image src="/image/aboutfront.png" width={900} height={500} alt="" className="max-md:hidden" />
                </div>

                <div className="items-center">
                    <p className="px-12 pb-4 ">
                        We believe that a well-designed space can enhance your quality of life. Our team of passionate designers is dedicated to creating beautiful and functional interiors that are tailored to your unique needs and style. We take pride in our attention to detail and our commitment to exceeding our clients' expectations.
                    </p>
                </div>
            </div>
        </div>
    );
}