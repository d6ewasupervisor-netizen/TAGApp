import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";

export default function ImpactsPage() {
    return (
        <div>
            <PageHeader title="Impacts Dashboard" description="Review and manage all team member schedule impacts.">
                <Button>Report New Impact</Button>
            </PageHeader>
            <div className="p-8 text-center text-muted-foreground bg-card rounded-lg">
                Impacts table and filtering will be displayed here.
            </div>
        </div>
    );
}
