'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  PlayCircleIcon, 
  SparklesIcon, 
  BookOpenIcon, 
  ChartBarIcon,
  ArrowRightIcon,
  CheckIcon
} from '@heroicons/react/24/outline'
import { Brain, Target, Calendar, FileText, Zap, Users } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Strategy",
      description: "Generate personalized content strategies with advanced AI algorithms"
    },
    {
      icon: BookOpenIcon,
      title: "5-Step Mini Course",
      description: "Progressive learning modules with video lessons and worksheets"
    },
    {
      icon: Calendar,
      title: "Interactive Planner",
      description: "Drag-and-drop content calendar with pillar-based organization"
    },
    {
      icon: FileText,
      title: "Caption Library",
      description: "Pre-written, editable captions organized by funnel stage"
    },
    {
      icon: Target,
      title: "Funnel Builder",
      description: "Visual funnel strategy builder for each content pillar"
    },
    {
      icon: ChartBarIcon,
      title: "Analytics & KPIs",
      description: "Track performance and optimize your content strategy"
    }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      content: "This platform revolutionized our content strategy. The AI suggestions are spot-on!",
      avatar: "👩‍💼"
    },
    {
      name: "Mike Chen",
      role: "Content Creator",
      content: "The course structure and workbook make strategy building so much easier.",
      avatar: "👨‍💻"
    },
    {
      name: "Lisa Rodriguez",
      role: "Small Business Owner",
      content: "Finally, a tool that helps me plan content without the overwhelm!",
      avatar: "👩‍🚀"
    }
  ]

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-6 lg:px-8 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl">
                🧠 Smart Content 
                <span className="block gradient-text">Strategy Builder</span>
              </h1>
              <p className="mt-6 text-xl leading-8 text-gray-300">
                Transform your content marketing with AI-powered strategies, interactive learning, 
                and a complete workbook system. Build, plan, and execute winning content strategies.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link
                  href="/auth/signup"
                  className="group rounded-md bg-white px-6 py-3 text-base font-semibold text-indigo-600 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all duration-200"
                >
                  Start Building Strategy
                  <ArrowRightIcon className="ml-2 h-4 w-4 inline group-hover:translate-x-1 transition-transform" />
                </Link>
                <button
                  onClick={() => setIsVideoPlaying(true)}
                  className="group flex items-center text-white hover:text-gray-300 transition-colors"
                >
                  <PlayCircleIcon className="h-8 w-8 mr-2 group-hover:scale-110 transition-transform" />
                  <span className="text-base font-semibold">Watch Demo</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-[max(50%-30rem,calc(50%-15rem))] top-[calc(50%-30rem)] -z-10 transform-gpu blur-3xl">
            <div className="aspect-[1108/632] w-[69.25rem] bg-gradient-to-r from-[#80caff] to-[#4f46e5] opacity-20" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold leading-7 text-indigo-300">Complete Solution</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Everything you need for content success
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col glass-morphism rounded-2xl p-8 hover:bg-white/20 transition-all duration-300"
                >
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-white">
                    <feature.icon className="h-6 w-6 flex-none text-indigo-300" aria-hidden="true" />
                    {feature.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-300">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-base font-semibold leading-7 text-indigo-300">Pricing</h2>
            <p className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              One-time investment, lifetime value
            </p>
          </div>
          <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            
            {/* Starter Plan */}
            <div className="flex flex-col justify-between rounded-3xl glass-morphism p-8 xl:p-10">
              <div>
                <h3 className="text-lg font-semibold leading-8 text-white">Starter</h3>
                <p className="mt-4 text-sm leading-6 text-gray-300">Perfect for individuals getting started</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-white">$47</span>
                  <span className="text-sm font-semibold leading-6 text-gray-300">one-time</span>
                </p>
                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-300">
                  <li className="flex gap-x-3">
                    <CheckIcon className="h-6 w-5 flex-none text-indigo-300" aria-hidden="true" />
                    5-Step Mini Course
                  </li>
                  <li className="flex gap-x-3">
                    <CheckIcon className="h-6 w-5 flex-none text-indigo-300" aria-hidden="true" />
                    AI Strategy Generator
                  </li>
                  <li className="flex gap-x-3">
                    <CheckIcon className="h-6 w-5 flex-none text-indigo-300" aria-hidden="true" />
                    Basic Workbook
                  </li>
                </ul>
              </div>
              <Link href="/auth/signup?plan=starter" className="mt-8 block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                Get Started
              </Link>
            </div>

            {/* Pro Plan - Featured */}
            <div className="flex flex-col justify-between rounded-3xl bg-white/10 p-8 ring-1 ring-white/20 xl:p-10">
              <div>
                <div className="flex items-center justify-between gap-x-4">
                  <h3 className="text-lg font-semibold leading-8 text-white">Pro</h3>
                  <p className="rounded-full bg-indigo-600/10 px-2.5 py-1 text-xs font-semibold leading-5 text-indigo-300">Most popular</p>
                </div>
                <p className="mt-4 text-sm leading-6 text-gray-300">Complete solution for serious content creators</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-white">$97</span>
                  <span className="text-sm font-semibold leading-6 text-gray-300">one-time</span>
                </p>
                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-300">
                  <li className="flex gap-x-3">
                    <CheckIcon className="h-6 w-5 flex-none text-indigo-300" aria-hidden="true" />
                    Everything in Starter
                  </li>
                  <li className="flex gap-x-3">
                    <CheckIcon className="h-6 w-5 flex-none text-indigo-300" aria-hidden="true" />
                    Interactive Workbook & Planner
                  </li>
                  <li className="flex gap-x-3">
                    <CheckIcon className="h-6 w-5 flex-none text-indigo-300" aria-hidden="true" />
                    Caption Library
                  </li>
                  <li className="flex gap-x-3">
                    <CheckIcon className="h-6 w-5 flex-none text-indigo-300" aria-hidden="true" />
                    PDF Export
                  </li>
                  <li className="flex gap-x-3">
                    <CheckIcon className="h-6 w-5 flex-none text-indigo-300" aria-hidden="true" />
                    Priority Support
                  </li>
                </ul>
              </div>
              <Link href="/auth/signup?plan=pro" className="mt-8 block rounded-md bg-white px-3 py-2 text-center text-sm font-semibold leading-6 text-indigo-600 shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Get Pro Access
              </Link>
            </div>

            {/* Enterprise Plan */}
            <div className="flex flex-col justify-between rounded-3xl glass-morphism p-8 xl:p-10">
              <div>
                <h3 className="text-lg font-semibold leading-8 text-white">Enterprise</h3>
                <p className="mt-4 text-sm leading-6 text-gray-300">For teams and agencies</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-white">Custom</span>
                </p>
                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-300">
                  <li className="flex gap-x-3">
                    <CheckIcon className="h-6 w-5 flex-none text-indigo-300" aria-hidden="true" />
                    Everything in Pro
                  </li>
                  <li className="flex gap-x-3">
                    <CheckIcon className="h-6 w-5 flex-none text-indigo-300" aria-hidden="true" />
                    Team Collaboration
                  </li>
                  <li className="flex gap-x-3">
                    <CheckIcon className="h-6 w-5 flex-none text-indigo-300" aria-hidden="true" />
                    White-label Options
                  </li>
                  <li className="flex gap-x-3">
                    <CheckIcon className="h-6 w-5 flex-none text-indigo-300" aria-hidden="true" />
                    Custom Integrations
                  </li>
                </ul>
              </div>
              <Link href="/contact" className="mt-8 block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-lg font-semibold leading-8 tracking-tight text-indigo-300">Testimonials</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Loved by content creators worldwide
            </p>
          </div>
          <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
            <div className="-mt-8 sm:-mx-4 sm:columns-3 sm:text-[0] lg:columns-3">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="pt-8 sm:inline-block sm:w-full sm:px-4"
                >
                  <figure className="rounded-2xl glass-morphism p-8 text-sm leading-6">
                    <blockquote className="text-gray-300">
                      <p>"{testimonial.content}"</p>
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-x-4">
                      <div className="text-2xl">{testimonial.avatar}</div>
                      <div>
                        <div className="font-semibold text-white">{testimonial.name}</div>
                        <div className="text-gray-400">{testimonial.role}</div>
                      </div>
                    </figcaption>
                  </figure>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}