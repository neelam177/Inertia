import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Post',
        href: '/post',
    },
];

interface Post {
    id: number;
    title: string;
    content: string;
    created_at: string;
}

export default function Dashboard({ posts }: { posts: Post[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Post" />
            <div className='container ms-auto p-4'>
                <div className='flex justify-between items-center mb-4'>
                    <h1 className='text-2xl font-bold'>Blog Post</h1>
                    <Link href="/posts/create" className='bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded'>
                        Create Post
                    </Link>
                </div>
                <div className='overflow-x-auto'>
                    <table className='w-full table-auto shadow-lg bg-white dark:bg-neutral-800 rounded-lg'>
                        <thead>
                            <tr className='border-b border-gray-200 dark:border-neutral-700'>
                                <th className='py-3 px-4 text-left'>ID</th>
                                <th className='py-3 px-4 text-left'>Title</th>
                                <th className='py-3 px-4 text-left'>Content</th>
                                <th className='py-3 px-4 text-left'>Created At</th>
                                <th className='py-3 px-4 text-left'>Actions</th>

                            </tr>
                        </thead>
                        <tbody>
                            {posts.map((post) => (
                                <tr key={post.id} className='border-b border-neutral-100 dark:border-neutral-800' >
                                    <td className='px-4 py-2'>{post.id}</td>
                                    <td className='px-4 py-2'>{post.title}</td>
                                    <td className='px-4 py-2'>{post.content}</td>
                                    <td className='px-4 py-2'>{post.created_at}</td>
                                    <td className='px-4 py-2'>
                                        <Link href={`/posts/${post.id}/edit`} className='bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600'>Edit</Link>
                                        <Link href={`/posts/${post.id}`} className='bg-red-500 hover:bg-red-600 rounded text-white px-4 py-1 ml-2'
                                            method='delete'
                                            as='button'
                                            onClick={(e) => {
                                                if (!confirm('Are you sure you want to delete this post ?')) {
                                                    e.preventDefault();
                                                }
                                            }}
                                        >Delete</Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
