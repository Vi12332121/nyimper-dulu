import Image from 'next/image';
import Link from 'next/link';

const events = [
    {
        name: "Summer Coding Camp",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5y3vv2Y7KGiIhHr9LIsDLWfULaFLhNvVUs0UUxBAGeZYr4wGXI7UIWoa16AdpohUu4SWQ10l-ZX6vDUyhe2zT_YY28MUKv5utmPdKC6WyGmTxtUUOGSJMf5ZTxWrPBQ4QPs1Wqfrew2Y_OWHoFaSPANA9zuZMM4Ea0O00Hm4iRzsr2CtucZ6ZFRVbALt5-UtHBDa0tCCdqvDMfaqk-OrZqUNIa3PATZqSgIzYIuih1IJZwEjhxRbXt_UiIsOyXa5uIsjaICRUcMR3",
        imageHint: "students coding on laptops",
        dates: "Jul 15 - Jul 26, 2024",
        status: "Upcoming",
        statusColor: "blue",
        capacity: "22 / 50",
        location: "Online",
    },
    {
        name: "AI Leadership Workshop",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoZ55e2-bjrvrjIB3b0ChYvjF_ddHtTqG8W2KMy9cHVIEKn-05qmt52Y8KVo-bVRETR3rx9X4aBMGHY0mkOQp1qK_AhjNQHsbAxIXJTiPeaDIdUxtupDIyzL5fpG-Apir2mUp-x4gfWBVvCDspM4B1qlX_ZDwjexv02HkimTDNGLuU44uPXC3rUcRrL-u8rU9OL2UzD_z92qt2Dx8G7oQt-n-WURTvubIa7pRTb8o0ugJbQYufSPGsS4VyVb_89uz1uULlabTc2lEE",
        imageHint: "group of people in a workshop",
        dates: "Aug 5 - Aug 7, 2024",
        status: "Upcoming",
        statusColor: "blue",
        capacity: "15 / 30",
        location: "Innovation Hub",
    },
    {
        name: "Intro to Robotics",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNaLn15blBCn4k-wVVkrmTI2Vrd_Jce49gfu7YqemyldNRbaOZUbEg9QLW-95aOhK3Fdr9oavBKXMAhv9BlpY7caSWv-6YW9eNXJluur7HdZE90snVdfgYt-Wi909bXWrGuVtPhCLo_RkJE8xPsruD7lqxa57-1KByhfCQ2bcmyqaAFqaDtr2OSFUUAFBXLCzhTIYG5pvJ2x0LOUKW0OfFHpyVjtmlPyFJPUsYb6T_a1wyAAw39TWgZyne_IwApIrKAAS1WF3Aqt7I",
        imageHint: "robot arm illustration",
        dates: "Jun 10 - Jun 14, 2024",
        status: "Active",
        statusColor: "green",
        capacity: "40 / 40",
        location: "Tech Center, Rm 101",
    },
    {
        name: "Design Thinking Sprint",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB276yGsLYrkSRy7gyu1B0n3XGWUJok2atWdIK8JMSBje-27iaEoE6R_hGFuldgWP95j2-m_ivNTz4G2f6QJds-DgCkHJg384DZVoTndZUIKn5dAnpuQ87L3zg-BUdQZ-vFGnni2ezssL_bDcfllB2yYAHREsj4nZ1unQC3ZrXX7pZaD5SsD3TbgueRFda47HGK_bpW2vTPNaLTrYKiRcjEOKQwQKbw7rrxZRPNnds08dvoGRNDZpGDGHnqw-N1GCcdYuiU8N9WTac5",
        imageHint: "sticky notes on a wall",
        dates: "May 20 - May 24, 2024",
        status: "Finished",
        statusColor: "gray",
        capacity: "28 / 30",
        location: "Online",
    },
    {
        name: "Data Science Bootcamp",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTEW91JR-16BXVDUd2g5XaXQR1O6cwASLChU06ewQOA9Qx2Mn5hV-bZIpD31DEwS-RZuRB2MNt-tv_XDOukjkYZKCcknjqj3JrMvcE7GE-K0bKx_G4egEKFWH6TSJ6K6_xLeD5Ly7fw5HmuPsMWirKvksv1WrObhxESQa5sFE23h7j09x0TE9Hr5AkzuWZBf7MZaqCTgrMTq1MTH2ndXO3gTJ-6y6CPGOtEFu9xDM3E9nKQWMjHIr3QEKDUJaMLEzhb6t40KC7Ds8u",
        imageHint: "graphs and charts on a screen",
        dates: "Sep 2 - Nov 22, 2024",
        status: "Registration Open",
        statusColor: "yellow",
        capacity: "5 / 60",
        location: "Hybrid",
    },
];

const statusClasses: { [key: string]: string } = {
    blue: "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200",
    green: "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
    gray: "bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200",
    yellow: "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200",
}

export default function EventsTable() {
    return (
        <div className="flex overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <table className="w-full text-left">
                <thead className="font-display">
                    <tr className="bg-gray-50 dark:bg-gray-900/50">
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Event/Camp Name</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Dates</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Capacity</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Location</th>
                        <th className="px-6 py-4 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {events.map((event) => (
                        <tr key={event.name} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                            <td className="h-[72px] px-6 py-4 text-neutral dark:text-white text-sm font-medium">
                                <div className="flex items-center gap-4">
                                    <Image src={event.imageUrl} alt={event.name} data-ai-hint={event.imageHint} width={40} height={40} className="rounded-md object-cover" />
                                    <span>{event.name}</span>
                                </div>
                            </td>
                            <td className="h-[72px] px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{event.dates}</td>
                            <td className="h-[72px] px-6 py-4">
                                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[event.statusColor]}`}>
                                    {event.status}
                                </span>
                            </td>
                            <td className="h-[72px] px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{event.capacity}</td>
                            <td className="h-[72px] px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">{event.location}</td>
                            <td className="h-[72px] px-6 py-4 text-sm font-medium">
                                <div className="flex items-center gap-4">
                                    <Link className="text-primary dark:text-accent-1/90 hover:underline" href="#">Edit</Link>
                                    <Link className="text-accent-2 hover:underline" href="#">Delete</Link>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
