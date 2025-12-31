import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";

export default function RecognitionPage() {
    return (
        <div>
            <PageHeader title="Recognition Dashboard" description="Approve and track positive recognition for your team.">
                <Button>Submit New Recognition</Button>
            </PageHeader>
            <div className="p-8 text-center text-muted-foreground bg-card rounded-lg">
                Recognition approval queue and history will be displayed here.
            </div>
        </div>
    );
}
