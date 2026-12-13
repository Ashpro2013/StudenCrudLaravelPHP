
import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

type StudentForm = {
    admission_number: string;
    name: string;
    email: string;
    phone: string;
    date_of_birth: string;
    gender: string;
    address: string;
};

export default function Create() {
    const { data, setData, post, processing, errors } = useForm<StudentForm>({
        admission_number: '',
        name: '',
        email: '',
        phone: '',
        date_of_birth: '',
        gender: '',
        address: '',
    });

    function submit(e: FormEvent) {
        e.preventDefault();
        post('/students');
    }

    return (
        <>
            <Head title="Add Student" />

            <div className="mx-auto max-w-3xl space-y-6 p-4 md:p-6">
                <div>
                    <Link
                        href="/students"
                        className="text-sm text-muted-foreground hover:underline"
                    >
                        ← Back to Students
                    </Link>

                    <h1 className="mt-3 text-2xl font-bold">
                        Add New Student
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Enter the student's information below.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-5 rounded-lg border bg-card p-6">

                    <div className="grid gap-2">
                        <label htmlFor="admission_number" className="text-sm font-medium">
                            Admission Number *
                        </label>
                        <input
                            id="admission_number"
                            value={data.admission_number}
                            onChange={e => setData('admission_number', e.target.value)}
                            className="rounded-md border bg-background px-3 py-2"
                            placeholder="e.g. STD001"
                            required
                        />
                        {errors.admission_number && (
                            <p className="text-sm text-destructive">{errors.admission_number}</p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <label htmlFor="name" className="text-sm font-medium">
                            Student Name *
                        </label>
                        <input
                            id="name"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            className="rounded-md border bg-background px-3 py-2"
                            placeholder="Full name"
                            required
                        />
                        {errors.name && (
                            <p className="text-sm text-destructive">{errors.name}</p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <label htmlFor="email" className="text-sm font-medium">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className="rounded-md border bg-background px-3 py-2"
                            placeholder="student@example.com"
                        />
                        {errors.email && (
                            <p className="text-sm text-destructive">{errors.email}</p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <label htmlFor="phone" className="text-sm font-medium">
                            Phone
                        </label>
                        <input
                            id="phone"
                            value={data.phone}
                            onChange={e => setData('phone', e.target.value)}
                            className="rounded-md border bg-background px-3 py-2"
                            placeholder="Phone number"
                        />
                        {errors.phone && (
                            <p className="text-sm text-destructive">{errors.phone}</p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <label htmlFor="date_of_birth" className="text-sm font-medium">
                            Date of Birth
                        </label>
                        <input
                            id="date_of_birth"
                            type="date"
                            value={data.date_of_birth}
                            onChange={e => setData('date_of_birth', e.target.value)}
                            className="rounded-md border bg-background px-3 py-2"
                        />
                        {errors.date_of_birth && (
                            <p className="text-sm text-destructive">{errors.date_of_birth}</p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <label htmlFor="gender" className="text-sm font-medium">
                            Gender
                        </label>
                        <select
                            id="gender"
                            value={data.gender}
                            onChange={e => setData('gender', e.target.value)}
                            className="rounded-md border bg-background px-3 py-2"
                        >
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                        {errors.gender && (
                            <p className="text-sm text-destructive">{errors.gender}</p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <label htmlFor="address" className="text-sm font-medium">
                            Address
                        </label>
                        <textarea
                            id="address"
                            rows={3}
                            value={data.address}
                            onChange={e => setData('address', e.target.value)}
                            className="rounded-md border bg-background px-3 py-2"
                            placeholder="Student address"
                        />
                        {errors.address && (
                            <p className="text-sm text-destructive">{errors.address}</p>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 border-t pt-5">
                        <Link
                            href="/students"
                            className="rounded-md border px-4 py-2 text-sm hover:bg-muted"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Save Student'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
