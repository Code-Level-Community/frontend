import DOMPurify from 'dompurify';

interface SafeHTMLProps {
    html: string;
    className?: string;
    allowedTags?: string[];
}

export const SafeHTML = ({ html, className, allowedTags }: SafeHTMLProps) => {
    const sanitizedHTML = DOMPurify.sanitize(html, {
        ALLOWED_TAGS: allowedTags || ['b', 'i', 'em', 'strong', 'a', 'p', 'br', 'ul', 'ol', 'li'],
        ALLOWED_ATTR: ['href', 'target', 'rel'],
    });

    return (
        <div
            className={className}
            dangerouslySetInnerHTML={{ __html: sanitizedHTML }}
        />
    );
};