'use client'

import {useEffect} from 'react'
import Link from 'next/link'
import SocialSignInSignUp from '@/components/SocialSignInSignUp'
import {Button, Description, FieldError, Form, Input, Label, TextField} from "@heroui/react";
import {Persons} from "@gravity-ui/icons";
// import {toast} from "@heroui/react";
import { toast } from 'react-hot-toast'
import { signIn } from "@/lib/auth-client";

export default function SignIn() {
     const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const email = formData.get('email')
        const password = formData.get('password')

        if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
          toast.error('Enter valid email email and password')
        } else {
            const { data, error } = await signIn.email({
              email: email as string,
              password: password as string,
              rememberMe: true,
              callbackURL: '/profile'
          })

          console.log('after submit', error)
        }
        
    };

  return (
    <div className='w-full sm:w-lg mx-auto px-4 py-10 flex flex-col gap-3'>
        <h2 className='font-bold text-center'>সাইন ইন</h2>
        <span className='w-full text-center'>বিস্তারিত দাম, বাজার তুলনা ও প্রোফাইল দেখতে অ্যাকাউন্টে ঢুকুন।</span>
        <Form
          className="flex flex-col gap-4 p-6 rounded-2xl bg-base-100"
          onSubmit={onSubmit}
          validationBehavior="aria"
        >
                   
              <TextField
                isRequired
                name="email"
                type="email"
                // validate={(value) => {
                //   if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                //     toast.error("Please enter a valid email address")
                //   }
        
                //   return null;
                // }}
              >
                <Label>ইমেইল</Label>
                <Input placeholder="you@example.com" />
                {/* <FieldError /> */}
              </TextField>
        
              <TextField
                isRequired
                minLength={8}
                name="password"
                type="password"
                // validate={(value) => {
                //   if (value.length < 8) {
                //     toast.error("Password must be at least 8 characters")
                //   }
                //   if (!/[A-Z]/.test(value)) {
                //     toast.error("Password must contain at least one uppercase letter")
                //   }
                //   if (!/[0-9]/.test(value)) {
                //     toast.error("Password must contain at least one number")
                //   }
        
                //   return null;
                // }}
              >
                <Label>পাসওয়ার্ড</Label>
                <Input placeholder="কমপক্ষে ৮ অক্ষর" />
                {/* <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description> */}
                {/* <FieldError /> */}
              </TextField>
        
            <Button type="submit" className="w-full text-center bg-primary text-primary-content">
               সাইন
            </Button>
            
            </Form>
            <span className='text-center'>অথবা</span>
              <SocialSignInSignUp/>
            <div className="flex items-center justify-center gap-1.5">
                <span>অ্যাকাউন্ট নেই? </span>
                <Link href="/signup" className="text-primary">সাইন আপ করুন</Link>
              </div>
    </div>
  )
}
