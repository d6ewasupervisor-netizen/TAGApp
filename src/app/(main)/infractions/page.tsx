import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";

export default function InfractionsPage() {
    return (
        <div>
            <PageHeader title="Infraction Dashboard" description="Log and track all team member infractions.">
                <Button>Report New Infraction</Button>
            </PageHeader>
             <div className="p-8 text-center text-muted-foreground bg-card rounded-lg">
                Infractions table and management tools will be displayed here.
            </div>
        </div>
    );
}
