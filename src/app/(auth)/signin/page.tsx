import React from 'react'
import SigninForm from './SigninForm'

const page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
  {/* Gradient glow */}
  <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl opacity-30 
                  bg-linear-to-r from-pink-500 to-rose-500" />
  <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-30 
                  bg-linear-to-r from-fuchsia-500 to-purple-500" />

  <SigninForm />
</div>

  )
}

export default page