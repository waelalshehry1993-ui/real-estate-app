import { PROPERTIES } from '@/data/properties';
import { notFound } from 'next/navigation';
import PropertyView from './PropertyView';

export function generateStaticParams() {
    return PROPERTIES.map((property) => ({
        id: property.id,
    }));
}

export default async function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const property = PROPERTIES.find((p) => p.id === id);

    if (!property) {
        notFound();
    }

    return <PropertyView property={property} />;
}
