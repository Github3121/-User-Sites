'use client';

import { LayoutList } from "lucide-react";
import { Permanent_Marker } from "next/font/google";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCardContext } from "@/context/CardContext";
import Card from "../Card/Card";

const permanentMarker = Permanent_Marker({
    weight: "400",
    subsets: ["latin"]
});

const Navbar = () => {
    const { count } = useCardContext();
    const pathname = usePathname();

    const renderTabs = (
            <>
                <li>
                    <Link
                        href={'/'}
                        className={pathname === '/' ? 'active font-bold border-2 border-green-500 text-white bg-gray-700' : ''}
                    >
                        Home
                    </Link>
                </li>
                <li>
                    <Link
                        href={'/users'}
                        className={pathname.startsWith('/users') ? 'active font-bold border-2 border-green-500 text-white bg-gray-700' : ''}
                    >
                        Users
                    </Link>
                </li>
                <li>
                    <Link
                        href={'/contacts'}
                        className={pathname.startsWith('/contacts') ? 'active font-bold border-2 border-green-500 text-white bg-gray-700' : ''}
                    >
                        Contacts
                    </Link>
                </li>
            </>
        );

    return (
        <div className={`fixed z-1000 navbar px-[10%] bg-base-100 shadow-sm ${permanentMarker.className}`}>
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-lg dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                        {renderTabs}
                    </ul>
                </div>
                <Link href="/" className="btn btn-ghost text-xl">USER INFO</Link>
            </div>

            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-1">
                    {renderTabs}
                </ul>
            </div>

            <div className="navbar-end flex gap-5">
                <div className="indicator">
                    <span className="indicator-item badge badge-secondary">{count.length}</span>
                    <button onClick={() => document.getElementById('my_modal_2').showModal()} className="btn btn-dash btn-primary rounded-full" title="Follow List">
                        <LayoutList />
                    </button>
                </div>
                <Link href="/admin" className="btn btn-primary" title="Admin">
                    Admin
                </Link>
            </div>
            {/* You can open the modal using document.getElementById('ID').showModal() method */}
            <dialog id="my_modal_2" className="modal">
                <div className="modal-box w-[80%] max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 w-full text-white">
                        {count.map((user) => <Card key={user.id} user={user} />)}
                        {count.length === 0 && (
                            <p className="text-center text-lg font-semibold text-gray-500 col-span-full">No users followed yet.</p>
                        )}
                    </div>
                </div>
                <form method="dialog" className="modal-backdrop">
                    <button>close</button>
                </form>
            </dialog>
        </div>
    );
};

export default Navbar;