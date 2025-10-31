
import EventsTable from '@/components/admin/events-table';

export default function AdminEventsPage() {
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="flex flex-wrap justify-between items-center gap-3 pb-6 font-display">
                <div className="flex min-w-72 flex-col gap-2">
                    <p className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em]">Events &amp; Camps</p>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Manage all events and camps for your organization.</p>
                </div>
            </div>
            <EventsTable />
        </div>
    );
}
