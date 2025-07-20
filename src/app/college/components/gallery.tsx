// import Image from "next/image";
import styles from "../collegePage.module.scss";

export interface GalleryProps {
  institute_images: {
    images: [
      {
        file_name: string;
        id: number;
        is_featured: number;
        media_type: string;
        status: string;
        title: string;
      }
    ];
  };
}

export default function Gallery({ institute_images }: GalleryProps) {
  return (
    <>
      <div id={styles.galleryWrapper}>
        <h2>Gallery</h2>
        <div className={styles.galleryParent}>
          {institute_images.images.length > 0 ? (
            institute_images.images.map((img) => (
                // <Image alt={img.title || `Gallery image}`} src={img.file_name} width={249} height={186} key={img.id} />
                <p key={img.id}>{img.title }</p>
              )
            )
          ) : (
            <div>No images available.</div>
          )}
        </div>
      </div>
    </>
  );
}
