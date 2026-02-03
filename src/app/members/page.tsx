import { Button } from '@heroui/react'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
        Members Page
        <Button variant = "outline">
            <Link href = "/">Go to Home</Link>
        </Button>
    </div>
  )
}

export default page