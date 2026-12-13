"use client";

import { useRef } from "react";
import Image, { type ImageProps } from "next/image";
import { X } from "lucide-react";

type ZoomableImageProps = Omit<ImageProps, "alt"> & { alt: string };

// An image that opens in a full-screen view when clicked. Uses a native
// <dialog>, so Escape closes it and focus stays inside while it is open.
export default function ZoomableImage({
  className,
  alt,
  ...props
}: ZoomableImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`View photo of ${alt} in full view`}
        className="block cursor-zoom-in rounded-lg"
      >
        <Image className={className} alt={alt} {...props} />
      </button>

      <dialog
        ref={dialogRef}
        // Clicking the backdrop (the dialog itself, not the photo) closes it.
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="m-0 h-screen max-h-none w-screen max-w-none cursor-zoom-out bg-black/90 p-4 backdrop:bg-black/90 open:flex open:items-center open:justify-center sm:p-10"
      >
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close full view"
          className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        <Image
          {...props}
          alt={alt}
          priority={false}
          className="max-h-full w-auto max-w-full cursor-default rounded-lg object-contain"
        />
      </dialog>
    </>
  );
}
