import { useId } from 'react';

interface PhotoPaperBallVisualProps {
  photoSrc?: string | null;
  isPlaceholder?: boolean;
  className?: string;
}

/**
 * Multi-faceted irregular SVG paper ball with sharp fold planes, deep crease shadows,
 * and clipped facets of the crumpled photograph (or archival maroon paper for placeholders)
 * mixed with the ivory reverse side of photo paper.
 */
export function PhotoPaperBallVisual({
  photoSrc,
  isPlaceholder = false,
  className = '',
}: PhotoPaperBallVisualProps) {
  const rawId = useId().replace(/:/g, '');
  const gradId = `ball-grad-${rawId}`;
  const patternId = `ball-photo-${rawId}`;
  const showPhotoFacets = Boolean(photoSrc) && !isPlaceholder;

  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`drop-shadow-[0_18px_28px_rgba(0,0,0,0.82)] ${className}`}
    >
      <defs>
        <radialGradient id={gradId} cx="38%" cy="35%" r="68%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="55%" stopColor="#EAD7B7" />
          <stop offset="100%" stopColor="#9C7D53" />
        </radialGradient>

        {showPhotoFacets && photoSrc && (
          <pattern
            id={patternId}
            patternUnits="userSpaceOnUse"
            width="140"
            height="140"
          >
            <image
              href={photoSrc}
              x="-18"
              y="-18"
              width="176"
              height="176"
              preserveAspectRatio="xMidYMid slice"
            />
          </pattern>
        )}
      </defs>

      {/* Outer irregular jagged crumpled paper-ball contour */}
      <path
        d="M66 10 L94 16 L118 34 L130 62 L122 92 L100 118 L68 128 L34 118 L14 92 L10 58 L24 28 L44 15 Z"
        fill={`url(#${gradId})`}
        stroke="#6E5232"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Printed photo / maroon archival facets tucked among white photo-paper reverse folds */}
      <polygon
        points="44,15 66,10 78,46 38,52"
        fill={showPhotoFacets ? `url(#${patternId})` : '#6A212B'}
        opacity="0.95"
      />
      <polygon
        points="10,58 24,28 38,52 34,82"
        fill="#FBF2E1"
        opacity="0.96"
      />
      <polygon
        points="66,10 94,16 118,34 84,54 78,46"
        fill="#F0DFC2"
        opacity="0.95"
      />
      <polygon
        points="38,52 78,46 68,84 34,82"
        fill={showPhotoFacets ? `url(#${patternId})` : '#4B141C'}
        opacity="0.92"
      />
      <polygon
        points="78,46 118,34 130,62 98,78 68,84"
        fill={showPhotoFacets ? `url(#${patternId})` : '#7C2632'}
        opacity="0.88"
      />
      <polygon
        points="130,62 122,92 100,118 98,78"
        fill="#C9AB7E"
        opacity="0.95"
      />
      <polygon
        points="34,82 68,84 58,114 34,118 14,92"
        fill="#E4CFAF"
        opacity="0.94"
      />
      <polygon
        points="68,84 98,78 100,118 68,128 58,114"
        fill={showPhotoFacets ? `url(#${patternId})` : '#380E14'}
        opacity="0.86"
      />

      {/* Directional lighting & crease shadow overlays for 3D depth */}
      <polygon points="44,15 66,10 78,46 38,52" fill="#FFFDF9" opacity="0.22" />
      <polygon points="68,84 98,78 100,118 68,128 58,114" fill="#1A070A" opacity="0.34" />
      <polygon points="130,62 122,92 100,118 98,78" fill="#2A0B10" opacity="0.22" />
      <polygon points="34,82 68,84 58,114 34,118 14,92" fill="#2A0B10" opacity="0.16" />

      {/* Crisp physical fold & crease ridge lines */}
      <path
        d="M24 28 L38 52 L68 84 L100 118 M66 10 L78 46 L98 78 L130 62 M10 58 L34 82 L58 114 M94 16 L84 54 L68 84 L34 118 M44 15 L38 52 L14 92"
        stroke="#4F3722"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.78"
      />

      {/* Bright specular paper-edge highlights along top-left ridges */}
      <path
        d="M26 29 L39 51 L77 46 M66 12 L77 45"
        stroke="#FFFDF9"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
}

/** Backwards-compatible alias */
export const PaperBallVisual = PhotoPaperBallVisual;
