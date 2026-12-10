type LoaderProps = {
  src: string;
  width: number;
  quality?: number;
};

export default function pagesImageLoader({ src }: LoaderProps) {
  if (/^(https?:|data:)/.test(src)) return src;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${basePath}${src.startsWith("/") ? src : `/${src}`}`;
}
