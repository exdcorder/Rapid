import { mapEmbedUrl, type Branch } from "@/lib/data";

export default function MapEmbed({ branch, className = "location__map" }: { branch: Branch; className?: string }) {
  return (
    <div className={className}>
      <iframe title={branch.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={mapEmbedUrl(branch)} />
    </div>
  );
}
