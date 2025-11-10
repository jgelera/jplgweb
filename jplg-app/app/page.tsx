import Image from "next/image";
import Link from "next/link";

export default function Home() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-lime-500">
            <div className="flex flex-col items-center justify-center w-[30vw] mx-auto m-8 mb-50 bg-black rounded-4xl ">
                <p className="text-center text-yellow-400 p-10 text-2xl">Login</p>
                <input 
                    placeholder="Enter your username..."
                    className="box-border border border-indigo-600 rounded-2xl w-3/5 mb-5 p-5" 
                />
                <input 
                    placeholder="Enter your password..."
                    className="box-border border border-indigo-600 rounded-2xl w-3/5 mb-5 p-5" 
                />
                <Link
                    href="/homepage"
                    className="box-border border border-indigo-600 rounded-sm mb-5 p-3 hover:bg-amber-600"
                >
                    <span>Submit</span>
                </Link>
                {/* <button className="box-border border border-indigo-600 rounded-sm mb-5 p-3 hover:bg-amber-600">Submit</button> */}
            </div>
        </div>
    );
}
