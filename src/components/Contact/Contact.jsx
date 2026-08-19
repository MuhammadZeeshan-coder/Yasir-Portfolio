import React, { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Send,
  CheckCircle,
  Loader2,
  ArrowUpRight,
} from 'lucide-react'
import SectionHeading from '../Shared/SectionHeading'
import Container from '../Shared/Container'
import AnimatedSection from '../Shared/AnimatedSection'
import { contactInfo } from '../../data/contact'

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }

    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }

    if (submitError) {
      setSubmitError('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const newErrors = validate()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      const response = await fetch(
        'https://formspree.io/f/xoeaywqn',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(formData),
        }
      )

      if (!response.ok) {
        throw new Error('Something went wrong')
      }

      setIsSubmitted(true)

      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: '',
      })
    } catch (error) {
      setSubmitError(
        'Unable to send your message. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-[420px] flex items-center justify-center">
        <div className="w-full text-center px-6 py-10">

          <div className="relative mx-auto mb-6 w-20 h-20">
            <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-30" />

            <div className="relative w-20 h-20 bg-green-50 border border-green-200 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">
            Message Sent Successfully!
          </h3>

          <p className="max-w-md mx-auto text-text-muted leading-relaxed">
            Thank you for reaching out. Your message has been received
            successfully. I'll get back to you as soon as possible.
          </p>

          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-primary-dark font-semibold hover:bg-accent-light transition-all duration-300"
          >
            Send Another Message
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Name + Email */}
      <div className="grid sm:grid-cols-2 gap-5">

        <div>
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-primary mb-2"
          >
            Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            className={`w-full px-4 py-3.5 bg-background border rounded-xl text-text placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all duration-300 ${
              errors.name
                ? 'border-red-300'
                : 'border-gray-200 hover:border-accent/40'
            }`}
          />

          {errors.name && (
            <p className="text-red-500 text-xs mt-1.5">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-primary mb-2"
          >
            Email <span className="text-red-500">*</span>
          </label>

          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className={`w-full px-4 py-3.5 bg-background border rounded-xl text-text placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all duration-300 ${
              errors.email
                ? 'border-red-300'
                : 'border-gray-200 hover:border-accent/40'
            }`}
          />

          {errors.email && (
            <p className="text-red-500 text-xs mt-1.5">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Phone + Company */}
      <div className="grid sm:grid-cols-2 gap-5">

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-primary mb-2"
          >
            Phone
          </label>

          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Your phone number"
            className="w-full px-4 py-3.5 bg-background border border-gray-200 rounded-xl text-text placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-accent/30 hover:border-accent/40 transition-all duration-300"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-sm font-semibold text-primary mb-2"
          >
            Company
          </label>

          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Your company"
            className="w-full px-4 py-3.5 bg-background border border-gray-200 rounded-xl text-text placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-accent/30 hover:border-accent/40 transition-all duration-300"
          />
        </div>
      </div>

      {/* Service */}
      <div>
        <label
          htmlFor="service"
          className="block text-sm font-semibold text-primary mb-2"
        >
          Service Needed
        </label>

        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full px-4 py-3.5 bg-background border border-gray-200 rounded-xl text-text focus:outline-none focus:ring-2 focus:ring-accent/30 hover:border-accent/40 transition-all duration-300"
        >
          <option value="">Select a service</option>
          <option value="digital-marketing">
            Digital Marketing Strategy
          </option>
          <option value="seo">SEO Optimization</option>
          <option value="social-media">
            Social Media Management
          </option>
          <option value="wordpress">
            WordPress Development
          </option>
          <option value="sales-marketing">
            Sales & Marketing Strategy
          </option>
          <option value="lead-generation">
            Lead Generation
          </option>
          <option value="growth">
            Business Growth Strategy
          </option>
          <option value="branding">
            Personal / Business Branding
          </option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-primary mb-2"
        >
          Message <span className="text-red-500">*</span>
        </label>

        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          placeholder="Tell me about your project..."
          className={`w-full px-4 py-3.5 bg-background border rounded-xl text-text placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all duration-300 resize-none ${
            errors.message
              ? 'border-red-300'
              : 'border-gray-200 hover:border-accent/40'
          }`}
        />

        {errors.message && (
          <p className="text-red-500 text-xs mt-1.5">
            {errors.message}
          </p>
        )}
      </div>

      {/* Error */}
      {submitError && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
          <span>{submitError}</span>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-primary-dark font-semibold rounded-xl hover:bg-accent-light hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>

    </form>
  )
}

function Contact() {
  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 bg-background overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <Container>

        <SectionHeading
          eyebrow="Contact"
          title="Let's Start a Conversation"
          description="Have a project in mind? I'd love to hear about it. Let's discuss how we can work together."
        />

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 mt-14">

          {/* Contact Info */}
          <AnimatedSection
            animation="fade-up"
            className="lg:col-span-2"
          >
            <div className="space-y-4">

              {/* Email */}
              <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-start gap-4">

                  <div className="shrink-0 w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent group-hover:text-primary-dark transition-all duration-300">
                    <Mail className="w-5 h-5 text-accent group-hover:text-primary-dark" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-bold text-primary mb-1">
                      Email
                    </h3>

                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-sm text-text-muted hover:text-accent transition-colors break-all"
                    >
                      {contactInfo.email}
                    </a>
                  </div>

                </div>
              </div>

              {/* Phone */}
              <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-start gap-4">

                  <div className="shrink-0 w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent transition-all duration-300">
                    <Phone className="w-5 h-5 text-accent group-hover:text-primary-dark" />
                  </div>

                  <div>
                    <h3 className="font-bold text-primary mb-1">
                      Phone
                    </h3>

                    <a
                      href={`tel:${contactInfo.phone}`}
                      className="text-sm text-text-muted hover:text-accent transition-colors"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>

                </div>
              </div>

              {/* Location */}
              <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-start gap-4">

                  <div className="shrink-0 w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent transition-all duration-300">
                    <MapPin className="w-5 h-5 text-accent group-hover:text-primary-dark" />
                  </div>

                  <div>
                    <h3 className="font-bold text-primary mb-1">
                      Location
                    </h3>

                    <p className="text-sm text-text-muted">
                      {contactInfo.location}
                    </p>
                  </div>

                </div>
              </div>

              {/* LinkedIn */}
              <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-start gap-4">

                  <div className="shrink-0 w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent transition-all duration-300">
                    <Linkedin className="w-5 h-5 text-accent group-hover:text-primary-dark" />
                  </div>

                  <div>
                    <h3 className="font-bold text-primary mb-1">
                      LinkedIn
                    </h3>

                    <a
                      href={contactInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-accent transition-colors"
                    >
                      View Profile
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                </div>
              </div>

            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection
            animation="fade-up"
            delay={200}
            className="lg:col-span-3"
          >
            <div className="relative bg-white rounded-3xl p-6 md:p-8 lg:p-10 border border-gray-100 shadow-lg">

              <div className="absolute top-0 left-10 right-10 h-1 bg-accent rounded-b-full" />

              <div className="mb-8">
                <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-2">
                  Get In Touch
                </p>

                <h3 className="text-2xl font-bold text-primary">
                  Send a Message
                </h3>

                <p className="mt-2 text-sm text-text-muted">
                  Fill out the form and I'll get back to you shortly.
                </p>
              </div>

              <ContactForm />

            </div>
          </AnimatedSection>

        </div>
      </Container>
    </section>
  )
}

export default Contact