"use client";

import SocialSignInSignUp from "@/components/SocialSignInSignUp";
import { signUp } from "@/lib/auth-client";
import {Button, Description, FieldError, Form, Input, Label, TextField, toast} from "@heroui/react";
import Link from "next/link";
import React, { FormEvent } from "react";

export default function Basic() {
  const onSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());
      // Convert FormData to plain object

      console.log('data from the form', data)

      const {data: resData, error} = await signUp.email({
         name: data.name as string,
         email: data.email as string, 
         password: data.password as string
      });

      console.log(resData, error)

      if (error) toast.danger(error.message)
   };

   return (
      <div className="w-full sm:w-lg mx-auto flex flex-col gap-6 px-4 py-6 text-sm">
         <div className="flex flex-col">
            <h3 className="text-center">অ্যাকাউন্ট তৈরি করুন</h3>
            <span className="text-center">বিনা খরচে সাইন আপ করে সব বিস্তারিত দাম দেখুন।</span>
         </div>
         <Form
            className="flex flex-col gap-4 p-6 rounded-2xl bg-base-100"
            onSubmit={onSubmit}
            validationBehavior="aria"
         >
               <TextField
                  isRequired
                  name="name"
                  type="text"
               >
                  <Label>নাম</Label>
                  <Input className="text-sm" placeholder="যেমন: রহিম উদ্দিন"/>
               </TextField>
            <TextField
               isRequired
               name="email"
               type="email"
            >
               <Label>ইমেইল</Label>
               <Input className="text-sm" placeholder="you@example.com" />
            </TextField>

            <TextField
               isRequired
               minLength={8}
               name="password"
               type="password"
            >
               <Label>পাসওয়ার্ড</Label>
               <Input className="text-sm" placeholder="কমপক্ষে ৮ অক্ষর" />
            </TextField>

            <Button type="submit" className="w-full text-center bg-primary text-primary-content">
               অ্যাকাউন্ট তৈরি করুন
            </Button>
         </Form>

         <span className="text-center">অথবা</span>
         <SocialSignInSignUp/>
         <div className="flex items-center justify-center gap-1.5">
            <span>অ্যাকাউন্ট আছে? </span>
            <Link href="/signin" className="text-primary">সাইন ইন করুন</Link>
         </div>
      </div>
  );
}