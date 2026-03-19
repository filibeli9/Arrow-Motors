"use client";
import PageHeader from '@/components/common/page-header'
import Spacer from '@/components/common/spacer'
import ContactForm from '@/components/contact/contact-form'
import { ContactMap } from '@/components/contact/contact-map'
import React from 'react'

const ContactPage = () => {
  return (
    <div>
      <PageHeader title="İLETİŞİM"/>
      <Spacer height={50} />
      <ContactMap/>
      <ContactForm/>
    </div>
  )
}

export default ContactPage
