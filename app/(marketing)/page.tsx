'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'
import {
  Shield,
  Zap,
  Users,
  CreditCard,
  MessageSquare,
  Globe,
} from 'lucide-react'

const features = [
  {
    title: 'Authentication',
    description:
      'Secure OAuth login with Google and GitHub. JWT sessions with role-based access control.',
    icon: Shield,
  },
  {
    title: 'Multi-Tenancy',
    description:
      'Full organization management with team invitations, roles, and permissions.',
    icon: Users,
  },
  {
    title: 'Payments',
    description:
      'Stripe subscriptions with support for credit cards, WeChat Pay, and Alipay.',
    icon: CreditCard,
  },
  {
    title: 'AI Integration',
    description:
      'Built-in AI chat with OpenAI and Anthropic. Token tracking and usage limits.',
    icon: MessageSquare,
  },
  {
    title: 'Performance',
    description:
      'Edge-ready with serverless PostgreSQL, Redis caching, and rate limiting.',
    icon: Zap,
  },
  {
    title: 'Global Ready',
    description:
      'International payments, dark mode, and responsive design out of the box.',
    icon: Globe,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="container mx-auto px-4 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="mx-auto max-w-3xl text-5xl font-bold tracking-tight sm:text-6xl">
            The Complete SaaS Framework for{' '}
            <span className="text-primary">Modern Teams</span>
          </h1>
          <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-lg">
            Everything you need to build, launch, and scale your SaaS product.
            Authentication, payments, AI, multi-tenancy — all production-ready.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/login">Get Started Free</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-24">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold tracking-tight">
            Everything You Need
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            A complete toolkit built with the best technologies.
          </p>
        </motion.div>

        <motion.div
          className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={itemVariants}>
              <Card className="h-full">
                <CardHeader>
                  <feature.icon className="text-primary mb-2 h-8 w-8" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA */}
      <section className="bg-muted/50 border-t py-24">
        <motion.div
          className="container mx-auto px-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Start building your SaaS product today. Free plan available.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/login">Start Building</Link>
          </Button>
        </motion.div>
      </section>
    </div>
  )
}
