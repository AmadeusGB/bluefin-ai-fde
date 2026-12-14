'use client';
import Image from 'next/image';

import { useRef, useState } from 'react';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
export function Gallery({
  photos,
}: {
  photos: { path: string; caption: string }[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const hasMore = photos.length > 1;
  function move(by: number) {
    setIndex((current) => (current + by + photos.length) % photos.length);
  }
  if (!photos.length) return null;
  return (
    <>
      <div className="gallery-grid" aria-label="现场照片">
        {photos.map((p, i) => (
          <button
            key={p.path}
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
            aria-label={`放大：${p.caption}`}
          >
            <Image
              src={p.path}
              alt={p.caption}
              width="900"
              height="650"
              sizes="(max-width: 760px) 90vw, 610px"
              loading="lazy"
            />
            <span>{p.caption}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="photo-dialog"
        aria-label="活动现场照片"
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') move(-1);
          if (event.key === 'ArrowRight') move(1);
        }}
      >
        <button
          className="dialog-close"
          onClick={() => dialog.current?.close()}
          aria-label="关闭照片"
        >
          <X />
        </button>
        <Image
          width={1600}
          height={1100}
          src={photos[index].path}
          alt={photos[index].caption}
        />
        <div className="lightbox-controls">
          {hasMore && (
            <button onClick={() => move(-1)} aria-label="上一张">
              <ArrowLeft />
            </button>
          )}
          <span aria-live="polite">
            {photos[index].caption} · {index + 1}/{photos.length}
          </span>
          {hasMore && (
            <button onClick={() => move(1)} aria-label="下一张">
              <ArrowRight />
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
