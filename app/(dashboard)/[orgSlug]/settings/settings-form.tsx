'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { updateOrganization } from '@/actions/organizations'

interface OrgSettingsFormProps {
  orgId: string
  initialName: string
  initialSlug: string
  disabled: boolean
}

export function OrgSettingsForm({
  orgId,
  initialName,
  initialSlug,
  disabled,
}: OrgSettingsFormProps) {
  const router = useRouter()
  const [name, setName] = useState(initialName)
  const [slug, setSlug] = useState(initialSlug)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const result = await updateOrganization(orgId, { name, slug })

    if (result.success) {
      setMessage('Settings updated successfully')
      if (slug !== initialSlug && result.data) {
        router.push(`/${result.data.slug}/settings`)
      }
    } else {
      setMessage(result.error ?? 'Failed to update settings')
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Organization Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={disabled}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="slug">URL Slug</Label>
        <Input
          id="slug"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          disabled={disabled}
          pattern="^[a-z0-9-]+$"
        />
      </div>
      {message && <p className="text-muted-foreground text-sm">{message}</p>}
      {!disabled && (
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save Changes'}
        </Button>
      )}
    </form>
  )
}
