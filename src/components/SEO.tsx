import { Metadata } from "next";

interface MetadataProps {
  title?: string;
  description?: string;
}

export const  createMetadata = ({
  title = "Default Title",
  description = "Default description",
}: MetadataProps): Metadata => ({
  title,
  description,
});
