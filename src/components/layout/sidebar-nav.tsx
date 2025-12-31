'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ShieldAlert,
  Megaphone,
  FileText,
  HeartHandshake,
  LayoutDashboard,
  BrainCircuit,
} from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Employee } from '@/lib/types';

interface SidebarNavProps {
  user: Employee;
}

export function SidebarNav({ user }: SidebarNavProps) {
  const pathname = usePathname();

  const menuItems = [
    {
      href: '/',
      label: 'Dashboard',
      icon: LayoutDashboard,
      roles: [ 'LEAD', 'SUPERVISOR'],
    },
    {
      label: 'Impacts',
      icon: ShieldAlert,
      roles: ['TEAMMATE', 'LEAD', 'SUPERVISOR'],
      subItems: [
        { href: '/impacts', label: 'Impacts Dashboard' },
        { href: '/impact-analysis', label: 'Impact Analysis' },
      ],
    },
    {
      label: 'Infractions',
      icon: Megaphone,
      roles: ['LEAD', 'SUPERVISOR'],
      subItems: [{ href: '/infractions', label: 'Infraction Dashboard' }],
    },
    {
      label: 'Corrective Actions',
      icon: FileText,
      roles: ['TEAMMATE', 'LEAD', 'SUPERVISOR'],
      subItems: [{ href: '/cafs', label: 'CAF Dashboard' }],
    },
    {
      label: 'Recognition',
      icon: HeartHandshake,
      roles: ['TEAMMATE', 'LEAD', 'SUPERVISOR'],
      subItems: [{ href: '/recognition', label: 'Recognition Dashboard' }],
    },
  ];

  const userHasRole = (roles: string[]) => roles.includes(user.role);

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <BrainCircuit className="text-primary w-8 h-8" />
          <h1 className="text-xl font-semibold text-sidebar-foreground">AccountabilityAI</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map(
            (item) =>
              userHasRole(item.roles) &&
              (item.subItems ? (
                <SidebarGroup key={item.label}>
                  <SidebarGroupLabel className="flex items-center gap-2">
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </SidebarGroupLabel>
                  {item.subItems.map((subItem) => (
                    <SidebarMenuItem key={subItem.href}>
                      <Link href={subItem.href} legacyBehavior passHref>
                        <SidebarMenuButton
                          isActive={pathname === subItem.href}
                          className="pl-8"
                        >
                          {subItem.label}
                        </SidebarMenuButton>
                      </Link>
                    </SidebarMenuItem>
                  ))}
                </SidebarGroup>
              ) : (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href} legacyBehavior passHref>
                    <SidebarMenuButton isActive={pathname === item.href}>
                      <item.icon className="mr-2" />
                      {item.label}
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))
          )}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className="my-2 bg-sidebar-border" />
        <div className="p-2 flex items-center gap-3">
          <Avatar>
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-semibold text-sm text-sidebar-foreground">{user.name}</span>
            <span className="text-xs text-muted-foreground">{user.email}</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
