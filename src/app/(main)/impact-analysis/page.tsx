import { PageHeader } from "@/components/shared/page-header";

export default function ImpactAnalysisPage() {
    return (
        <div>
            <PageHeader title="Impact Analysis Tool" description="Analyze historical data and forecasts to predict staffing shortages." />
            <div className="p-8 text-center text-muted-foreground bg-card rounded-lg">
                The GenAI-powered Impact Analysis form and results will be displayed here.
            </div>
        </div>
    );
}
