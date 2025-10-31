import AdminHeader from '@/components/admin/header';
import EventsTable from '@/components/admin/events-table';
import ManageEventTypes from '@/components/admin/manage-event-types';
import ManageTags from '@/components/admin/manage-tags';

export default function AdminPage() {
    return (
        <>
            <AdminHeader />
            <div className="flex-1 p-8 overflow-y-auto">
                <div className="flex flex-wrap justify-between items-center gap-3 pb-6 font-display">
                    <div className="flex min-w-72 flex-col gap-2">
                        <p className="text-neutral dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em]">Events &amp; Camps</p>
                        <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Manage all events and camps for your organization.</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <EventsTable />
                    </div>
                    <div className="space-y-8">
                        <ManageEventTypes />
                        <ManageTags />
                    </div>
                </div>
            </div>
        </>
    );
}
