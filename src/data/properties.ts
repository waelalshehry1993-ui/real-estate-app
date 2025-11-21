export interface Property {
    id: string;
    title: string;
    price: number;
    priceValue: number; // For filtering
    location: string;
    city: string;
    district: string;
    type: 'sale' | 'rent';
    category: 'villa' | 'apartment' | 'land';
    area: number;
    bedrooms: number;
    bathrooms: number;
    // Aliases for compatibility
    beds: number;
    baths: number;

    imageUrl: string;
    images: string[];
    description: string;
    features: string[];
    featured?: boolean;

    // New Fields
    dateAdded: string;
    streetWidth?: number;
    propertyAge?: string;
    unitComponents?: string[];
    videoUrl?: string;
    guarantees?: string[];
    marketerName?: string;
    unitsCount?: number;

    // Project Fields
    listingType?: 'single' | 'project';
    units?: Property[];
    parentProjectId?: string;
    unitName?: string;
    additionalComponents?: string;
}

export const PROPERTIES: Property[] = [
    {
        id: '1',
        title: 'فيلا مودرن فاخرة في حي النخيل',
        price: 4500000,
        priceValue: 4500000,
        location: 'https://goo.gl/maps/xyz',
        city: 'الرياض',
        district: 'حي النخيل',
        type: 'sale',
        category: 'villa',
        area: 450,
        bedrooms: 5,
        bathrooms: 6,
        beds: 5,
        baths: 6,
        imageUrl: 'https://images.unsplash.com/photo-1600596542815-22b5c1221b83?q=80&w=1000&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1600596542815-22b5c1221b83?q=80&w=1000&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1000&auto=format&fit=crop'
        ],
        description: 'فيلا مودرن بتصميم عصري وتشطيبات راقية جداً. تقع في أرقى أحياء الرياض. تحتوي على مسبح وحديقة ومصعد.',
        features: ['مسبح', 'حديقة', 'مصعد', 'تكييف مركزي', 'موقف سيارات'],
        featured: true,
        dateAdded: '2023-10-25',
        streetWidth: 20,
        propertyAge: 'جديد',
        unitComponents: ['مجلس رجال', 'صالة عائلية', 'مطبخين', 'غرفة خادمة', 'غرفة سائق'],
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        guarantees: ['ضمان على الهيكل الإنشائي ١٠ سنوات', 'ضمان على السباكة والكهرباء ٥ سنوات', 'ضمان على العوازل ١٠ سنوات'],
        marketerName: 'أحمد العقاري',
        unitsCount: 1,
        listingType: 'single'
    },
    {
        id: '2',
        title: 'شقة تمليك بمدخل خاص',
        price: 850000,
        priceValue: 850000,
        location: 'https://goo.gl/maps/abc',
        city: 'جدة',
        district: 'حي الروضة',
        type: 'sale',
        category: 'apartment',
        area: 180,
        bedrooms: 3,
        bathrooms: 3,
        beds: 3,
        baths: 3,
        imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1000&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1000&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop'
        ],
        description: 'شقة فاخرة في موقع مميز قريب من الخدمات.',
        features: ['مدخل خاص', 'موقف خاص', 'قريب من المسجد'],
        featured: false,
        dateAdded: '2023-10-20',
        streetWidth: 15,
        propertyAge: 'سنتين',
        unitComponents: ['مجلس', 'صالة', 'مطبخ راكب'],
        marketerName: 'مكتب الرواد',
        unitsCount: 1,
        listingType: 'single'
    },
    {
        id: '3',
        title: 'أرض سكنية تجارية',
        price: 1200000,
        priceValue: 1200000,
        location: 'https://goo.gl/maps/123',
        city: 'الخبر',
        district: 'حي الحزام الذهبي',
        type: 'sale',
        category: 'land',
        area: 600,
        bedrooms: 0,
        bathrooms: 0,
        beds: 0,
        baths: 0,
        imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop',
        images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop'],
        description: 'أرض مستوية في موقع استراتيجي.',
        features: ['على شارعين', 'مصرح ٤ أدوار'],
        featured: true,
        dateAdded: '2023-10-15',
        streetWidth: 30,
        marketerName: 'سعيد للخدمات العقارية',
        unitsCount: 1,
        listingType: 'single'
    },
    {
        id: '4',
        title: 'مشروع أبراج العليا السكني',
        price: 0, // Price varies
        priceValue: 0,
        location: 'https://goo.gl/maps/project',
        city: 'الرياض',
        district: 'حي العليا',
        type: 'sale',
        category: 'apartment',
        area: 5000, // Total project area
        bedrooms: 0,
        bathrooms: 0,
        beds: 0,
        baths: 0,
        imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop'
        ],
        description: 'مشروع سكني متكامل الخدمات في قلب الرياض، يتميز بتصاميم عصرية ومرافق حيوية تشمل نادي رياضي، مسبح، وحدائق.',
        features: ['نادي رياضي', 'مسبح مشترك', 'حدائق', 'أمن 24 ساعة', 'مواقف قبو'],
        featured: true,
        dateAdded: '2023-11-01',
        streetWidth: 40,
        propertyAge: 'تحت الإنشاء',
        guarantees: ['ضمان هيكلي 10 سنوات', 'ضمان تشطيبات سنتين'],
        marketerName: 'شركة التطوير العقاري',
        unitsCount: 12,
        listingType: 'project',
        units: [
            {
                id: '4-1',
                title: 'شقة نموذج A',
                unitName: 'نموذج A - إطلالة عادية',
                price: 750000,
                priceValue: 750000,
                location: '',
                city: 'الرياض',
                district: 'حي العليا',
                type: 'sale',
                category: 'apartment',
                area: 120,
                bedrooms: 2,
                bathrooms: 2,
                beds: 2,
                baths: 2,
                imageUrl: '',
                images: [],
                description: '',
                features: [],
                additionalComponents: 'بلكونة، غرفة غسيل',
                parentProjectId: '4',
                dateAdded: '2023-11-01'
            },
            {
                id: '4-2',
                title: 'شقة نموذج B',
                unitName: 'نموذج B - إطلالة على الحديقة',
                price: 950000,
                priceValue: 950000,
                location: '',
                city: 'الرياض',
                district: 'حي العليا',
                type: 'sale',
                category: 'apartment',
                area: 150,
                bedrooms: 3,
                bathrooms: 3,
                beds: 3,
                baths: 3,
                imageUrl: '',
                images: [],
                description: '',
                features: [],
                additionalComponents: 'غرفة خادمة، بلكونة واسعة',
                parentProjectId: '4',
                dateAdded: '2023-11-01'
            },
            {
                id: '4-3',
                title: 'بنتاهاوس',
                unitName: 'بنتاهاوس فاخر',
                price: 1800000,
                priceValue: 1800000,
                location: '',
                city: 'الرياض',
                district: 'حي العليا',
                type: 'sale',
                category: 'apartment',
                area: 250,
                bedrooms: 4,
                bathrooms: 5,
                beds: 4,
                baths: 5,
                imageUrl: '',
                images: [],
                description: '',
                features: [],
                additionalComponents: 'تراس خاص، غرفة سائق، غرفة خادمة',
                parentProjectId: '4',
                dateAdded: '2023-11-01'
            }
        ]
    }
];
