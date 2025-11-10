import Image from "next/image";

export default function CompanySection() {
    return (
        <div className="py-4 bg-zinc-100 dark:bg-gray-900">
            <p className="py-4 text-lg font-medium text-center opacity-40 dark:text-gray-400">Featured In</p>
            <div className="container flex flex-wrap items-center justify-between">
                <p className="w-full text-center text-gray-500 dark:text-gray-400">Your logos here</p>
            </div>
        </div>
    );
}