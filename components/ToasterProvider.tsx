'use client'

import { Toaster } from 'react-hot-toast'

export default function () {
  return (
    <Toaster
        position='top-right'
        reverseOrder={false}
        gutter={9}
        toastOptions={{
            duration: 3000,
            style: {
                fontSize: '14px'
            },
            success: {
                duration: 3000
            },
            error: {
                duration: 4000
            }
        }}
    />
  )
}
