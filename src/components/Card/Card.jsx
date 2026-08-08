'use client';

import { useCardContext } from "@/context/CardContext";
import { UserPlus, UserX } from "lucide-react";
import Link from "next/link";

export default function Card({ user }) {
    const { count, incrementCount, decrementCount } = useCardContext();
    return (
        <div className="relative w-full max-w-[530px] aspect-[0.79] overflow-hidden rounded-[42px] border-2 border-white/90 bg-[#e8e1df] shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_18px_45px_rgba(0,0,0,0.12)] isolation-isolate hover:*:shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_18px_45px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.5)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)]">

            {/* Profile Image */}
            <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=90" alt="Sophie Bennett" className="absolute inset-0 h-full w-full object-cover object-top" />

            {/* Bottom Gradient */}
            <div className="absolute inset-0 z-[1] bg-gradient-to-b from-transparent via-white/5 to-white/85" />

            {/* Content */}
            <div className="absolute inset-0 z-[2] flex flex-col justify-end px-[38px] pb-[25px]">

                {/* Profile Info */}
                <div className="mb-7">
                    <div className="flex items-center gap-2">
                        <Link href={`/users/${user.id}`} className="m-0 text-[clamp(26px,5vw,34px)] font-bold leading-[1.1] tracking-[-1.1px] text-[#111]">
                            {user.name}
                        </Link>

                        {/* Verified */}
                        <span className="flex items-center justify-center text-[#75d72f]">
                            <svg
                                width="28"
                                height="28"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path
                                    d="M12 3.5L14.1 5.2L16.8 5.1L17.8 7.6L20 9.1L19.2 11.7L20 14.3L17.8 15.8L16.8 18.3L14.1 18.2L12 20.5L9.9 18.2L7.2 18.3L6.2 15.8L4 14.3L4.8 11.7L4 9.1L6.2 7.6L7.2 5.1L9.9 5.2L12 3.5Z"
                                    fill="currentColor"
                                />
                                <path
                                    d="M9 12L11 14L15 10"
                                    stroke="white"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </span>
                    </div>

                    <p className="mt-2.5 text-[clamp(16px,2.5vw,21px)] font-normal leading-[1.35] tracking-[-0.35px] text-black/60">
                        <span className="text-rotate text-2xl leading-[2]">
                            <span className="justify-items-center">
                                <span>{user.company.name}</span>
                                <span>{user.company.catchPhrase}</span>
                                <span>{user.company.bs}</span>
                                <span>{user.address.street}</span>
                                <span>{user.address.city}</span>
                                <span>{user.address.zipcode}</span>
                            </span>
                        </span>
                    </p>
                </div>

                {/* Bottom */}
                <div className="flex flex-wrap items-center justify-between gap-3.5">

                    {/* Stats */}
                    <div className="flex items-center gap-2">

                        {/* Followers */}
                        <div className="flex h-[49px] min-w-[78px] items-center justify-center gap-2 rounded-full border border-white/65 bg-white/35 px-3 backdrop-blur-[12px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] hover:bg-accent hover:text-accent-content duration-300">
                            <svg
                                width="19"
                                height="19"
                                viewBox="0 0 24 24"
                                fill="none"
                                className="text-[#242424]"
                            >
                                <circle
                                    cx="12"
                                    cy="8"
                                    r="4"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                />
                                <path
                                    d="M4.5 20C5.2 16.7 7.8 14.5 12 14.5C16.2 14.5 18.8 16.7 19.5 20"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                />
                            </svg>

                            <span className="text-base font-medium text-[#242424]">
                                {user.address.suite}
                            </span>
                        </div>

                        {/* Following */}
                        <div className="flex h-[49px] min-w-[78px] items-center justify-center gap-2 rounded-full border border-white/65 bg-white/35 px-3 backdrop-blur-[12px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] hover:bg-accent hover:text-accent-content duration-300">
                            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" className="text-[#242424]">
                                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                                <path d="M8 12.2L10.5 14.5L16 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>

                            <span className="text-base font-medium text-[#242424]">
                                <a href={`https://www.google.com/maps?q=${user.address.geo.lat},${user.address.geo.lng}`} target="_blank" rel="noopener noreferrer" >
                                    Location
                                </a>
                            </span>
                        </div>
                    </div>

                    {/* Follow Button */}
                    {count.find((u) => u.id === user.id) ? (
                        <button onClick={() => decrementCount(user)} type="button" className="flex h-[49px] items-center justify-center gap-1.5 rounded-full border-0 px-6 text-base font-semibold text-[#111] shadow-[0_5px_15px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-200 hover:-translate-y-0.5 cursor-plus bg-green-500 text-center">
                            <UserX /> Unfollow
                        </button>
                    ) : (
                        <button onClick={() => incrementCount(user)} type="button" className="flex h-[49px] items-center justify-center gap-1.5 rounded-full border-0 bg-white/90 px-6 text-base font-semibold text-[#111] shadow-[0_5px_15px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white cursor-plus">
                            <UserPlus /> Follow
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}