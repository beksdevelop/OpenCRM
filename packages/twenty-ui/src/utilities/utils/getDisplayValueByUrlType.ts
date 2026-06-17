import { type LinkType } from '@ui/navigation';
import { isDefined } from '@ui/utilities/utils/isDefined';

type getUrlDisplayValueByUrlTypeProps = {
  type: LinkType;
  href: string;
};

export const getDisplayValueByUrlType = ({
  type,
  href,
}: getUrlDisplayValueByUrlTypeProps) => {
  if (type === 'linkedin') {
    const matches = href.match(
      /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/(?:in|company|school)\/([^/?#]+)/,
    );
    if (isDefined(matches?.[1])) {
      return decodeURIComponent(matches[1]);
    } else {
      return 'LinkedIn';
    }
  }

  if (type === 'twitter' || type === 'x') {
    const matches = href.match(
      /(?:https?:\/\/)?(?:www\.)?(?:twitter\.com|x\.com)\/@?([^/?#]+)/,
    );
    if (isDefined(matches?.[1])) {
      return `@${decodeURIComponent(matches[1])}`;
    } else {
      return type === 'x' ? '@x' : '@twitter';
    }
  }

  if (type === 'facebook') {
    const matches = href.match(
      /(?:https?:\/\/)?(?:www\.)?facebook\.com\/([^/?#]+)/,
    );
    if (isDefined(matches?.[1])) {
      return decodeURIComponent(matches[1]);
    } else {
      return 'Facebook';
    }
  }

  if (type === 'instagram') {
    const matches = href.match(
      /(?:https?:\/\/)?(?:www\.)?instagram\.com\/@?([^/?#]+)/,
    );
    if (isDefined(matches?.[1])) {
      return `@${decodeURIComponent(matches[1])}`;
    } else {
      return '@instagram';
    }
  }

  if (type === 'tiktok') {
    const matches = href.match(
      /(?:https?:\/\/)?(?:www\.)?tiktok\.com\/@?([^/?#]+)/,
    );
    if (isDefined(matches?.[1])) {
      return `@${decodeURIComponent(matches[1])}`;
    } else {
      return '@tiktok';
    }
  }

  if (type === 'bluesky') {
    const matches = href.match(
      /(?:https?:\/\/)?(?:www\.)?bsky\.app\/profile\/([^/?#]+)/,
    );
    if (isDefined(matches?.[1])) {
      return decodeURIComponent(matches[1]);
    } else {
      return 'Bluesky';
    }
  }
};
