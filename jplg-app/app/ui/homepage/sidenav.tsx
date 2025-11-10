import Image from "next/image";
import Link from "next/link";

export default function Sidenav() {
    return (
        <div className="bg-amber-300 w-full h-screen justify-center">
            <div className="flex flex-col items-center justify-center w-full p-10 py-0 pt-10">
                <div className="w-full flex items-center justify-center">
                    <div className="relative w-1/2 flex items-center justify-center"> 
                        <div className="pb-[80%] w-[80%] bg-gray-100 rounded-full overflow-hidden dark:bg-gray-600">
                            <span className="absolute inset-0 flex items-center justify-center font-medium text-gray-600 dark:text-gray-300 text-3xl">
                                JG
                            </span>
                        </div>
                    </div>
                </div>
                <div className="relative inline-flex items-center justify-center w-full h-10 pt-2">
                    <span className="text-amber-950">Josef Gelera</span>
                </div>
            </div>

            <hr className="w-[90%] h-1 mx-auto my-2 bg-gray-100 border-0 rounded-sm md:my-3 dark:bg-gray-700"></hr>

            <div className="flex flex-col items-center w-full p-10 pt-0">
                <Link
                    href="/homepage"
                    className="flex items-center justify-center box-border border border-hidden w-full rounded-sm p-2 hover:bg-amber-600"
                >
                    <span className="text-amber-950">Dashboard</span>
                </Link>
                <Link
                    href="/"
                    className="flex items-center justify-center box-border border border-hidden w-full mt-5 rounded-sm p-2 hover:bg-amber-600"
                >
                    <span className="text-amber-950">Notes</span>
                </Link>
                <Link
                    href="/"
                    className="flex items-center justify-center box-border border border-hidden w-full mt-5 rounded-sm p-2 hover:bg-amber-600"
                >
                    <span className="text-amber-950">Calendar</span>
                </Link>
                <Link
                    href="/"
                    className="box-border border fixed bottom-0 border-indigo-600 rounded-sm mb-10 p-3 hover:bg-amber-600"
                >
                    <span className="text-amber-950">Logout</span>
                </Link>
            </div>
        </div>
        // <div className="flex items-center justify-center h-full-screen bg-amber-50">
            
        //     {/* SIDENAV */}
        //     <div className="flex flex-col items-center w-1/4 min-h-screen ">
// 
                // <div className="flex flex-col items-center justify-center w-full p-10 py-0 pt-10">
                //     <div className="w-full flex items-center justify-center">
                //         <div className="relative w-1/2 flex items-center justify-center"> 
                //             <div className="pb-[80%] w-[80%] bg-gray-100 rounded-full overflow-hidden dark:bg-gray-600">
                //                 <span className="absolute inset-0 flex items-center justify-center font-medium text-gray-600 dark:text-gray-300 text-3xl">
                //                     JG
                //                 </span>
                //             </div>
                //         </div>
                //     </div>
                //     <div className="relative inline-flex items-center justify-center w-1/2 h-10 pt-2">
                //         <span className="text-amber-950">Josef Gelera</span>
                //     </div>
                // </div>

        //         <hr className="w-9/10 h-1 mx-0 my-4 bg-gray-100 border-0 rounded-sm md:my-5 dark:bg-gray-700"></hr>

                // <div className="flex flex-col items-center w-full p-10 pt-0">
                //     <Link
                //         href="/"
                //         className="flex items-center justify-center box-border border border-hidden w-full rounded-sm p-2 hover:bg-amber-600"
                //     >
                //         <span className="text-amber-950">Dashboard</span>
                //     </Link>
                //     <Link
                //         href="/"
                //         className="flex items-center justify-center box-border border border-hidden w-full mt-5 rounded-sm p-2 hover:bg-amber-600"
                //     >
                //         <span className="text-amber-950">Notes</span>
                //     </Link>
                //     <Link
                //         href="/"
                //         className="flex items-center justify-center box-border border border-hidden w-full mt-5 rounded-sm p-2 hover:bg-amber-600"
                //     >
                //         <span className="text-amber-950">Calendar</span>
                //     </Link>
                //     <Link
                //         href="/"
                //         className="box-border border fixed bottom-0 border-indigo-600 rounded-sm mb-10 p-3 hover:bg-amber-600"
                //     >
                //         <span className="text-amber-950">Logout</span>
                //     </Link>
                // </div>
        //     </div>

        //     <div className="w-1 h-screen mx-5 bg-gray-100 border-0 dark:bg-gray-700"></div>

        //     {/* MAIN BODY */}
        //     {/* <div className="w-3/4 min-h-screen">

        //     </div> */}
        // </div>
    );
}
