'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { Building2, ChevronsUpDown, Plus } from 'lucide-react'

interface Organization {
  id: string
  name: string
  slug: string
  plan: string
  role: string
}

interface OrganizationSwitcherProps {
  organizations: Organization[]
  currentOrgSlug?: string
}

export function OrganizationSwitcher({
  organizations,
  currentOrgSlug,
}: OrganizationSwitcherProps) {
  const router = useRouter()
  const currentOrg = organizations.find((o) => o.slug === currentOrgSlug)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="w-full justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            <span className="truncate">
              {currentOrg?.name ?? 'Select organization'}
            </span>
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64">
        <DropdownMenuLabel>Organizations</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {organizations.map((org) => (
          <DropdownMenuItem
            key={org.id}
            onClick={() => router.push(`/${org.slug}/members`)}
          >
            <Building2 className="mr-2 h-4 w-4" />
            <span className="flex-1 truncate">{org.name}</span>
            <Badge variant="secondary" className="ml-2 text-xs">
              {org.plan}
            </Badge>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push('/new-organization')}>
          <Plus className="mr-2 h-4 w-4" />
          Create organization
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
