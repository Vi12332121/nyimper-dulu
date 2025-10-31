
import RegistrantInformation from '@/components/admin/registrant-information';
import EventDetails from '@/components/admin/event-details';
import RegistrationStatus from '@/components/admin/registration-status';
import PaymentHistory from '@/components/admin/payment-history';
import { Button } from '@/components/ui/button';

export default function RegistrantDetailPage({ params }: { params: { id: string } }) {
    const registrant = {
        id: params.id,
        name: "Liam Johnson",
        registrationId: "REG-20230615-001"
    }

    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 mb-8">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em] font-display">Registration Details</h1>
                        <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Registration ID: #{registrant.registrationId}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <Button className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                            <span className="material-symbols-outlined text-sm">edit</span>
                            <span>Update Status</span>
                        </Button>
                        <Button className="bg-accent-2 text-white gap-2 text-sm font-bold hover:opacity-90 transition-opacity">
                            <span className="material-symbols-outlined text-sm">cancel</span>
                            <span>Cancel Registration</span>
                        </Button>
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 flex flex-col gap-8">
                        <RegistrantInformation />
                        <EventDetails />
                    </div>
                    <div className="lg:col-span-1 flex flex-col gap-8">
                        <RegistrationStatus />
                        <PaymentHistory />
                    </div>
                </div>
            </div>
        </div>
    );
}
