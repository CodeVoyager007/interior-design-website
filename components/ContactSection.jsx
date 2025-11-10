import { TbArrowUpRight } from "react-icons/tb";

export default function ContactSection() {
    return (
        <div className="bg-zinc-100 dark:bg-gray-800">
            <div className="container items-center text-center border-b-2 dark:border-gray-700 lg:justify-between lg:flex py-14">
                <div className="py-4">
                    <p className="text-2xl">Ready to</p>
                    <h1 className="text-3xl font-medium lg:text-6xl">Start Your Project?</h1>
                </div>
                <a className="inline-flex items-center gap-1 px-6 py-3 text-sm text-white rounded-full shadow-lg bg-gray-950 hover:bg-gray-800 hover:ring-2 hover:ring-gray-950 ring-offset-2 dark:bg-gray-700 dark:hover:bg-gray-600" href="">Get a Free Consultation <TbArrowUpRight className="text-xl" /> </a>
            </div>
        </div>
    )
}