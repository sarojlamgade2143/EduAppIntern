import React from 'react';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
    return (
        <nav class="flex  ml-auto">
            <a href="" class="font-[poppins] m-4  hover:border-2 rounded-lg border-black hover:h-8 ">Login</a>
            <a href="" class="font-semibold pr-8 m-4 hover:border-2 rounded-lg border-black hover:h-8 ">Sign Up</a>
            <a href="" class="hover:rounded-lg hover:border-2 bg-gray-200 p-2">Sign Up</a>
        </nav>
    );
}