'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';

interface ImageUploaderProps {
    images: string[];
    onImagesChange: (images: string[]) => void;
    coverImage: string;
    onCoverChange: (image: string) => void;
}

export default function ImageUploader({ images, onImagesChange, coverImage, onCoverChange }: ImageUploaderProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const newImages = Array.from(e.target.files).map(file => URL.createObjectURL(file));
            const updatedImages = [...images, ...newImages];
            onImagesChange(updatedImages);

            // Set first image as cover if none exists
            if (!coverImage && updatedImages.length > 0) {
                onCoverChange(updatedImages[0]);
            }
        }
    };

    const removeImage = (index: number) => {
        const imageToRemove = images[index];
        const newImages = images.filter((_, i) => i !== index);
        onImagesChange(newImages);

        if (coverImage === imageToRemove) {
            onCoverChange(newImages.length > 0 ? newImages[0] : '');
        }
    };

    return (
        <div style={{ border: '2px dashed #e2e8f0', borderRadius: '8px', padding: '1.5rem', textAlign: 'center' }}>
            <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
                ref={fileInputRef}
            />

            <div style={{ marginBottom: '1.5rem' }}>
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                        background: 'var(--primary)',
                        color: 'white',
                        border: 'none',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: 600
                    }}
                >
                    رفع صور (أو اسحب وأفلت)
                </button>
                <p style={{ color: 'var(--muted)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                    يمكنك اختيار صور متعددة
                </p>
            </div>

            {images.length > 0 && (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                    gap: '1rem',
                    marginTop: '1rem'
                }}>
                    {images.map((img, idx) => (
                        <div key={idx} style={{ position: 'relative', aspectRatio: '1/1' }}>
                            <Image
                                src={img}
                                alt={`Upload ${idx}`}
                                fill
                                style={{
                                    objectFit: 'cover',
                                    borderRadius: '4px',
                                    border: coverImage === img ? '3px solid var(--primary)' : '1px solid #e2e8f0'
                                }}
                                onClick={() => onCoverChange(img)}
                            />
                            {coverImage === img && (
                                <span style={{
                                    position: 'absolute',
                                    top: '4px',
                                    right: '4px',
                                    background: 'var(--primary)',
                                    color: 'white',
                                    fontSize: '0.7rem',
                                    padding: '2px 6px',
                                    borderRadius: '4px',
                                    zIndex: 10
                                }}>
                                    الرئيسية
                                </span>
                            )}
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removeImage(idx);
                                }}
                                style={{
                                    position: 'absolute',
                                    top: '-8px',
                                    left: '-8px',
                                    background: 'red',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '24px',
                                    height: '24px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    zIndex: 20
                                }}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
