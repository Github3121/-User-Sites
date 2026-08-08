import Link from "next/link";
import { use } from "react";
const usersData = fetch(`https://jsonplaceholder.typicode.com/users`).then(response => response.json());

export default async function UserDetailsPage({ params }) {
    const users = await use(usersData);
    const { userId } = await params;

    const user = users.find((u) => u.id === parseInt(userId));
    const { address, company } = user;

    const mapUrl = `https://www.google.com/maps?q=${address.geo.lat},${address.geo.lng}`;

    return (
        <main className="min-h-screen bg-[#f6f7f9] mt-15 px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">

                {/* Back */}
                <Link
                    href="/users"
                    className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-black"
                >
                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                    >
                        <path
                            d="M19 12H5M12 19L5 12L12 5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>

                    Back to Users
                </Link>

                {/* Main Card */}
                <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

                    {/* Header */}
                    <div className="relative overflow-hidden bg-[#111827] px-6 py-10 sm:px-10">

                        {/* Background decoration */}
                        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5" />
                        <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-white/5" />

                        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">

                            {/* Avatar */}
                            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-white text-3xl font-bold text-gray-900 shadow-lg overflow-hidden">
                                {/* {user.name
                                    .split(" ")
                                    .map((name) => name[0])
                                    .join("")} */}
                                <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=90" alt="Sophie Bennett" className="" />
                            </div>

                            {/* User Info */}
                            <div>
                                <div className="mb-2 flex flex-wrap items-center gap-3">
                                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                        {user.name}
                                    </h1>

                                    <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white backdrop-blur">
                                        @{user.username}
                                    </span>
                                </div>

                                <p className="text-gray-300">
                                    {company.name}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_0.9fr]">

                        {/* Left */}
                        <div className="space-y-8">

                            {/* Contact */}
                            <section>
                                <h2 className="mb-4 text-lg font-semibold text-gray-900">
                                    Contact Information
                                </h2>

                                <div className="space-y-3">

                                    {/* Email */}
                                    <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                                            <svg
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <path
                                                    d="M4 6H20V18H4V6Z"
                                                    stroke="currentColor"
                                                    strokeWidth="1.7"
                                                    strokeLinejoin="round"
                                                />
                                                <path
                                                    d="M4 7L12 13L20 7"
                                                    stroke="currentColor"
                                                    strokeWidth="1.7"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                Email
                                            </p>

                                            <a
                                                href={`mailto:${user.email}`}
                                                className="truncate text-sm font-medium text-gray-800 hover:underline"
                                            >
                                                {user.email}
                                            </a>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                                            <svg
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <path
                                                    d="M6.5 4H9L10.5 8L8.5 9.5C9.4 11.5 11 13.1 13 14L14.5 12L18.5 13.5V16C18.5 17.1 17.6 18 16.5 18C10.4 18 6 13.6 6 7.5C6 6.4 6.4 5.5 6.5 4Z"
                                                    stroke="currentColor"
                                                    strokeWidth="1.7"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>

                                        <div>
                                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                Phone
                                            </p>

                                            <a
                                                href={`tel:${user.phone}`}
                                                className="text-sm font-medium text-gray-800 hover:underline"
                                            >
                                                {user.phone}
                                            </a>
                                        </div>
                                    </div>

                                    {/* Website */}
                                    <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                                            <svg
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <circle
                                                    cx="12"
                                                    cy="12"
                                                    r="9"
                                                    stroke="currentColor"
                                                    strokeWidth="1.7"
                                                />
                                                <path
                                                    d="M3 12H21M12 3C14.2 5.4 15.3 8.4 15.3 12C15.3 15.6 14.2 18.6 12 21C9.8 18.6 8.7 15.6 8.7 12C8.7 8.4 9.8 5.4 12 3Z"
                                                    stroke="currentColor"
                                                    strokeWidth="1.7"
                                                />
                                            </svg>
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                Website
                                            </p>

                                            <a
                                                href={`https://${user.website}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="truncate text-sm font-medium text-gray-800 hover:underline"
                                            >
                                                {user.website}
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Company */}
                            <section>
                                <h2 className="mb-4 text-lg font-semibold text-gray-900">
                                    Company
                                </h2>

                                <div className="rounded-2xl border border-gray-200 p-5">
                                    <h3 className="text-base font-semibold text-gray-900">
                                        {company.name}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-gray-500">
                                        {company.catchPhrase}
                                    </p>

                                    <div className="mt-4 inline-flex rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">
                                        {company.bs}
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Right */}
                        <div className="space-y-8">

                            {/* Address */}
                            <section>
                                <h2 className="mb-4 text-lg font-semibold text-gray-900">
                                    Location
                                </h2>

                                <div className="overflow-hidden rounded-2xl border border-gray-200">

                                    {/* Map placeholder */}
                                    <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#e9eef0]">

                                        {/* Simple map pattern */}
                                        <div className="absolute inset-0 opacity-40">
                                            <div className="absolute left-[15%] top-0 h-full w-px rotate-[25deg] bg-white" />
                                            <div className="absolute left-[45%] top-0 h-full w-px rotate-[-18deg] bg-white" />
                                            <div className="absolute left-[72%] top-0 h-full w-px rotate-[12deg] bg-white" />
                                            <div className="absolute top-[35%] h-px w-full rotate-[-8deg] bg-white" />
                                            <div className="absolute top-[70%] h-px w-full rotate-[7deg] bg-white" />
                                        </div>

                                        {/* Pin */}
                                        <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-xl">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                                                <svg
                                                    width="20"
                                                    height="20"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M20 10C20 15.5 12 21 12 21C12 21 4 15.5 4 10C4 5.6 7.6 2 12 2C16.4 2 20 5.6 20 10Z"
                                                        stroke="currentColor"
                                                        strokeWidth="1.7"
                                                    />
                                                    <circle
                                                        cx="12"
                                                        cy="10"
                                                        r="2.5"
                                                        stroke="currentColor"
                                                        strokeWidth="1.7"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Address details */}
                                    <div className="p-5">
                                        <p className="font-medium text-gray-900">
                                            {address.street}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-500">
                                            {address.suite}, {address.city}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            {address.zipcode}
                                        </p>

                                        {/* Coordinates */}
                                        <div className="mt-5 grid grid-cols-2 gap-3">
                                            <div className="rounded-xl bg-gray-50 p-3">
                                                <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                                                    Latitude
                                                </p>

                                                <p className="mt-1 text-sm font-semibold text-gray-800">
                                                    {address.geo.lat}
                                                </p>
                                            </div>

                                            <div className="rounded-xl bg-gray-50 p-3">
                                                <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                                                    Longitude
                                                </p>

                                                <p className="mt-1 text-sm font-semibold text-gray-800">
                                                    {address.geo.lng}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Google Maps */}
                                        <a
                                            href={mapUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-black text-sm font-semibold text-white transition hover:bg-gray-800"
                                        >
                                            Open in Google Maps

                                            <svg
                                                width="17"
                                                height="17"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <path
                                                    d="M7 17L17 7M9 7H17V15"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </section>

                            {/* Username Card */}
                            <div className="rounded-2xl bg-gray-900 p-6 text-white">
                                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                                    Username
                                </p>

                                <p className="mt-2 text-2xl font-semibold">
                                    @{user.username}
                                </p>

                                <p className="mt-2 text-sm text-gray-400">
                                    User ID #{user.id}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}