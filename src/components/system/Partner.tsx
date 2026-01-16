import { MapPin, Phone, ExternalLink, Tag } from "lucide-react";

export interface PartnerProps {
  title: string;
  address: string;
  tags: string;
  phone: string;
  maps: string;
  website: string;
}

export default function Partner({
  title,
  address,
  tags,
  phone,
  maps,
  website,
}: PartnerProps) {
  const formatTags = tags.split(",").map((tag) => tag.trim());
  const formatPhone = phone.replace(/\D/g, "");

  return (
    <div className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      {/* Header */}
      <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold text-gray-900">
        {website ? (
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-blue-600"
          >
            {title}
            <ExternalLink className="h-4 w-4 opacity-60" />
          </a>
        ) : (
          title
        )}
      </h2>

      {/* Address */}
      <div className="mb-3 flex items-start gap-2 text-sm text-gray-600">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
        <p dangerouslySetInnerHTML={{ __html: address }} />
      </div>

      {/* Tags */}
      {formatTags.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {formatTags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
            >
              <Tag className="h-3 w-3 text-gray-400" />
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer actions */}
      <div className="flex flex-wrap items-center gap-4 text-sm">
        {phone && (
          <a
            href={`tel:${formatPhone}`}
            className="inline-flex items-center gap-2 font-medium text-gray-700 hover:text-blue-600"
          >
            <Phone className="h-4 w-4 text-gray-400" />
            {phone}
          </a>
        )}

        <a
          href={maps}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-medium text-blue-600 hover:underline"
        >
          <MapPin className="h-4 w-4" />
          View on Maps
        </a>
      </div>
    </div>
  );
}
