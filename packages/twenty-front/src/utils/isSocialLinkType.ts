import { LinkType } from 'twenty-ui-deprecated/navigation';

// Single source of truth for which link types render as a social handle
// (via SocialLink) instead of a plain RoundedLink. Add new social platforms
// here so every display component stays in sync.
const SOCIAL_LINK_TYPES = [
  LinkType.LinkedIn,
  LinkType.Twitter,
  LinkType.Facebook,
  LinkType.Instagram,
];

export const isSocialLinkType = (type: LinkType): boolean =>
  SOCIAL_LINK_TYPES.includes(type);
