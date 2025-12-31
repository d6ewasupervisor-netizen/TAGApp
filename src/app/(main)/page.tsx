import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  FileText,
  HeartHandshake,
  Megaphone,
  ShieldAlert,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { callouts, infractions, cafs, recognitions } from '@/lib/data';
import { CallOutStatus, InfractionStatus, CAFStatus } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';

export default function DashboardPage() {
  const pendingImpacts = callouts.filter(
    (c) => c.status === CallOutStatus.SUBMITTED
  ).length;
  const pendingInfractions = infractions.filter(
    (i) => i.status === InfractionStatus.PENDING
  ).length;
  const pendingCafs = cafs.filter(
    (c) => c.status === CAFStatus.DRAFT || c.status === CAFStatus.PENDING_ASSOCIATE_SIG
  ).length;
  const pendingRecognitions = recognitions.filter((r) => r.pending).length;
  
  const recentActivity = [
    ...callouts.map(item => ({...item, type: 'Impact', date: item.submittedAt})),
    ...infractions.map(item => ({...item, type: 'Infraction', date: item.reportedAt})),
    ...cafs.map(item => ({...item, type: 'CAF', date: item.createdAt})),
    ...recognitions.map(item => ({...item, type: 'Recognition', date: item.createdAt}))
  ].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 5);


  const getStatusBadge = (type: string, status: string, pending?: boolean) => {
    switch (type) {
      case 'Impact':
        if (status === CallOutStatus.SUBMITTED) return <Badge variant="destructive">Pending Review</Badge>;
        if (status === CallOutStatus.EXCUSED) return <Badge variant="secondary">Excused</Badge>;
        if (status === CallOutStatus.UNEXCUSED) return <Badge>Unexcused</Badge>;
        return <Badge variant="outline">{status}</Badge>;
      case 'Infraction':
        if (status === InfractionStatus.PENDING) return <Badge variant="destructive">Pending</Badge>;
        return <Badge variant="secondary">{status}</Badge>;
      case 'CAF':
        if (status === CAFStatus.DRAFT || status === CAFStatus.PENDING_ASSOCIATE_SIG) return <Badge variant="destructive">Pending</Badge>;
        if (status === CAFStatus.COMPLETED) return <Badge className="bg-green-600">Completed</Badge>;
        return <Badge variant="secondary">{status}</Badge>;
      case 'Recognition':
        if (pending) return <Badge variant="destructive">Pending Approval</Badge>;
        return <Badge className="bg-green-600">Approved</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  }

  const getActivityDescription = (activity: any) => {
    switch (activity.type) {
        case 'Impact':
            return `New impact report from ${activity.employeeName} for reason: ${activity.reason}.`;
        case 'Infraction':
            return `New infraction reported by ${activity.reportedByName} for ${activity.employeeName}: ${activity.type}.`;
        case 'CAF':
            return `Corrective action for ${activity.employeeName} regarding ${activity.subject} is now ${activity.status}.`;
        case 'Recognition':
            return `${activity.pending ? 'New' : 'Approved'} recognition for ${activity.employeeName} submitted by ${activity.submittedByName}.`;
        default:
            return 'New activity';
    }
  }

  return (
    <>
      <PageHeader title="Supervisor Dashboard" description="Overview of team accountability and pending actions." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Impacts</CardTitle>
            <ShieldAlert className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingImpacts}</div>
            <p className="text-xs text-muted-foreground">Awaiting review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              New Infractions
            </CardTitle>
            <Megaphone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingInfractions}</div>
            <p className="text-xs text-muted-foreground">Require action</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending CAFs</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingCafs}</div>
            <p className="text-xs text-muted-foreground">Awaiting signatures</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Recognitions
            </CardTitle>
            <HeartHandshake className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingRecognitions}</div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            A log of the latest events across the platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivity.map((activity) => (
                <TableRow key={`${activity.type}-${activity.id}`}>
                  <TableCell>
                    <div className="font-medium">{activity.type}</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">
                      {getActivityDescription(activity)}
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(activity.type, activity.status, activity.pending)}
                  </TableCell>
                  <TableCell className="text-right">
                    {formatDistanceToNow(activity.date, { addSuffix: true })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
