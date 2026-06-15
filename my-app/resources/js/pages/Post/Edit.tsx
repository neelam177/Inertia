import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Head, Link, useForm } from "@inertiajs/react";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Edit Post',
        href: '/posts/edit'
    },
]

interface Post {
    id: number;
    title: string;
    content: string;
}

export default function Edit({ post }: { post: Post }) {

    const { data, setData, errors, put, reset, processing } = useForm({
        title: post.title,
        content: post.content,
    })

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('posts.update', post.id), {
            onSuccess: () => reset()
        })
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Post" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-4">
                        <div className='flex justify-between items-center'>
                            <h1 className='text-2xl font-bold'>Edit Post</h1>
                            <Link href="/posts" className='bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded'>
                                Back to Posts
                            </Link>
                        </div>
                    </div>
                    <form onSubmit={submit} method="post">
                        <div className="mt-4">
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
                            <input type="text" name="title" value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="Title"
                                id="title" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                        </div>
                        <div className="mt-4">
                            <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
                            <textarea name="content" id="content" rows={3}
                                value={data.content}
                                onChange={(e) => setData('content', e.target.value)}
                                placeholder="Content"
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"></textarea>
                            {errors.content && <p className="text-red-500 text-sm mt-1">{errors.content}</p>}
                        </div>
                        <div className="mt-4">
                            <button type="submit" disabled={processing} className="cursor-pointer inline-flex items-center px-4 py-2 bg-blue-500 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-25 transition ease-in-out duration-150">
                                {processing ? 'Updating...' : 'Update Post'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
