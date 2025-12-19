



import React from 'react'
import Link from 'next/link'
import { Button } from './ui/button'

function CTA() {
  return (
      <section className="bg-primary text-primary py-16">
           
           <div className="container mx-auto text-center py-16">

         <h1 className='text-3xl font-bold mb-4 text-white    '>Ready to exprience our coice</h1>
       <p className='text-lg mb-8 max-w-2xl mx-auto text-white'>
        Book your table now or order oniline for pickup
       </p>

    <div className='flex gap-4 justify-center'>

   <Button asChild variant="secondary" size={"lg"}>
   
   <Link  href="/reservation">Book a Table</Link>

   </Button>
 <Button asChild variant="secondary" size={"lg"}>
   
   <Link  href="/order">Order oniline</Link>

   </Button>

    </div>


           </div>


      </section>
  )
}

export default CTA













