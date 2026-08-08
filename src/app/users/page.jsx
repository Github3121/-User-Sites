'use client';
import Card from '@/components/Card/Card';
import { useCardContext } from '@/context/CardContext';
import React, { use } from 'react';

const usersData = fetch('https://jsonplaceholder.typicode.com/users').then(response => response.json());

const UsersPage = () => {
    const crackUsersData = use(usersData);
    const { count } = useCardContext();
    return (
        <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center text-center">
            <header className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Users</h1>
                <p className="text-slate-500 mt-1">Manage and view registered team members.</p>
            </header>
            <main className="w-full max-w-5xl">
                <div className="overflow-x-auto">
                    {/* <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm"> */}
                        <table className="w-full text-left text-sm text-gray-600">
                            {/* Table Header */}
                            <thead className="bg-gray-100 text-xs uppercase tracking-wider text-gray-700">
                                <tr>
                                    <th className="px-6 py-3 font-semibold">Name</th>
                                    <th className="px-6 py-3 font-semibold">Email</th>
                                    <th className="px-6 py-3 font-semibold">Phone</th>
                                    <th className="px-6 py-3 font-semibold">Role / Company</th>
                                    <th className="px-6 py-3 font-semibold">Website</th>
                                </tr>
                            </thead>

                            {/* Table Body */}
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {crackUsersData.map((user) => (
                                    <tr
                                        key={user.id}
                                        className={`transition-colors hover:border hover:border-blue-500 cursor-pointer duration-150 ${count.find((u) => u === user) ? 'bg-green-200 cursor-check' : 'cursor-check-error'}`}
                                    >
                                        {/* Name Column */}
                                        <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                            {user.name}
                                        </td>

                                        {/* Email Column */}
                                        <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                                            <a
                                                href={`mailto:${user.email}`}
                                                className="hover:text-blue-600 hover:underline"
                                            >
                                                {user.email}
                                            </a>
                                        </td>

                                        {/* Phone Column */}
                                        <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                                            {user.phone}
                                        </td>

                                        {/* Role/Company Column - Styled as a badge */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                                                {user.company?.name || 'N/A'}
                                            </span>
                                        </td>

                                        {/* Website Column */}
                                        <td className="px-6 py-4 whitespace-nowrap text-blue-600 font-medium">
                                            <a
                                                href={`https://${user.website}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="hover:underline flex items-center gap-1"
                                            >
                                                {user.website}
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    {/* </div> */}
                </div>
            </main>
            <hr className='w-full mt-10' />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 w-full">
                {crackUsersData.map((user) => <Card key={user.id} user={user} />)}
            </div>
            <hr className='w-full mt-10' />
            <footer className="mt-10 text-sm text-slate-500">
                &copy; {new Date().getFullYear()} Your Company. All rights reserved.
            </footer>
        </div>
    );
};

export default UsersPage;