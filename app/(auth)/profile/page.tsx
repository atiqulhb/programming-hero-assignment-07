'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import type { SubmitEvent } from 'react'
import { signOut, updateUser, useSession } from "@/lib/auth-client";
import toast from 'react-hot-toast';
import { error } from 'console';

export default function page() {
    const { data: session, isPending } = useSession();
     const router = useRouter()

    const handleUpdateUser = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

        const form = e.currentTarget
        const formData = new FormData(form)
        const newName = formData.get('new-name') as string

        if (typeof newName !== 'string' || !newName.trim()) {
            toast.error('Enter a valid string')
            return
        }

        const { data, error } = await updateUser({
            name: newName
        })

        if (error) {
            toast.error(error.message ?? 'Something went wrong')
            return
        }

        form.reset()
    }

    const handleLogout = async () => {
        const { error } = await signOut({
            fetchOptions: {
                onSuccess: () => {
                    toast.success("logged out successfully")
                    router.replace('/')
                    router.refresh()
                }
            }
        })
    }

  return (
    <div className='px-4 py-6 flex flex-col gap-6'>
        <div>
            <h2 className='text-2xl font-bold'>আমার প্রোফাইল</h2>
            <span className='text-sm text-base-content/70'>আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন।</span>
        </div>
        <div className='w-full flex flex-col gap-6 items-center justify-between p-6 bg-base-100 rounded-4xl'>
            <div className='flex flex-col items-center'>
                <h3 className='text-xl font-semibold'>{session?.user?.name}</h3>
                <span className='text-md text-base-content/70'>{session?.user?.email}</span>
            </div>
            <button
                className='px-4 py-0.5 rounded-2xl border border-error text-error text-sm font-semibold cursor-pointer bg-white'
                onClick={handleLogout}
            >
                ↩ সাইন আউট
            </button>
        </div>
        <div className='p-5 rounded-4xl'>
            <h3 className='text-lg font-semibold mb-3'>তথ্য</h3>
            <form className='p-6 flex flex-col text-sm gap-2' onSubmit={handleUpdateUser}>
                <label className='font-medium'>নাম</label>
                <input type='text' name="new-name" className='px-4 py-2 rounded-lg border border-base-300 bg-base-100'/>
                <button type="submit" className='px-4 py-2 w-full bg-primary font-semibold rounded-lg text-primary-content'>আপডেট</button>
            </form>
        </div>
    </div>
  )
}
