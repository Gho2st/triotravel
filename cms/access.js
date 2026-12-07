// Publiczne API (/api/...) pokazuje tylko opublikowane treści; wersje robocze – po zalogowaniu.
export const readPublished = ({ req }) => (req.user ? true : { _status: { equals: "published" } });
