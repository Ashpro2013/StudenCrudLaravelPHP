
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

type Student = {
    id: number;
    admission_number: string;
    name: string;
    email: string | null;
    phone: string | null;
    date_of_birth: string | null;
    gender: string | null;
    address: string | null;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type Props = {
    students: {
        data: Student[];
        current_page: number;
        last_page: number;
        total: number;
        links: PaginationLink[];
    };
    filters: {
        search?: string;
    };
};

export default function Index({ students, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');

    function handleSearch(e: React.FormEvent) {
        e.preventDefault();

        router.get(
            '/students',
            { search },
            { preserveState: true, replace: true }
        );
    }

    function deleteStudent(id: number) {
        if (confirm('Are you sure you want to delete this student?')) {
            router.delete(`/students/${id}`);
        }
    }

    return (
        <>
            <Head title="Students" />

            <div className="space-y-6 p-4 md:p-6">

                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Students
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Manage your student records.
                        </p>
                    </div>

                    <Link
                        href="/students/create"
                        className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                        + Add Student
                    </Link>
                </div>

                {/* Summary */}
                <div className="rounded-lg border bg-card p-5">
                    <p className="text-sm text-muted-foreground">
                        Total Students
                    </p>
                    <p className="mt-2 text-3xl font-bold">
                        {students.total}
                    </p>
                </div>

                {/* Search */}
                <form
                    onSubmit={handleSearch}
                    className="flex flex-col gap-2 sm:flex-row"
                >
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name, admission number or email..."
                        className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                    />

                    <button
                        type="submit"
                        className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                        Search
                    </button>
                </form>

                {/* Students Table */}
                <div className="overflow-hidden rounded-lg border">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50">
                                <tr className="text-left">
                                    <th className="px-4 py-3">Admission No.</th>
                                    <th className="px-4 py-3">Student Name</th>
                                    <th className="px-4 py-3">Email</th>
                                    <th className="px-4 py-3">Phone</th>
                                    <th className="px-4 py-3 text-right">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y">
                                {students.data.length > 0 ? (
                                    students.data.map((student) => (
                                        <tr
                                            key={student.id}
                                            className="hover:bg-muted/30"
                                        >
                                            <td className="px-4 py-3 font-medium">
                                                {student.admission_number}
                                            </td>

                                            <td className="px-4 py-3">
                                                {student.name}
                                            </td>

                                            <td className="px-4 py-3">
                                                {student.email ?? '-'}
                                            </td>

                                            <td className="px-4 py-3">
                                                {student.phone ?? '-'}
                                            </td>

                                            <td className="px-4 py-3">
                                                <div className="flex justify-end gap-3">
                                                    <Link
                                                        href={`/students/${student.id}`}
                                                        className="text-primary hover:underline"
                                                    >
                                                        View
                                                    </Link>

                                                    <Link
                                                        href={`/students/${student.id}/edit`}
                                                        className="text-primary hover:underline"
                                                    >
                                                        Edit
                                                    </Link>

                                                    <button
                                                        onClick={() => deleteStudent(student.id)}
                                                        className="text-destructive hover:underline"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-4 py-12 text-center text-muted-foreground"
                                        >
                                            No students found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-col justify-between gap-3 border-t p-4 sm:flex-row sm:items-center">
                        <p className="text-sm text-muted-foreground">
                            Page {students.current_page} of {students.last_page}
                            {' · '}
                            {students.total} students
                        </p>

                        <div className="flex flex-wrap gap-1">
                            {students.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url ?? '#'}
                                    preserveScroll
                                    className={`rounded-md border px-3 py-1.5 text-sm ${
                                        link.active
                                            ? 'bg-primary text-primary-foreground'
                                            : 'hover:bg-muted'
                                    } ${
                                        !link.url
                                            ? 'pointer-events-none opacity-40'
                                            : ''
                                    }`}
                                >
                                    {link.label
                                        .replace('&laquo;', '«')
                                        .replace('&raquo;', '»')}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
