interface PageTitleProps {
  text: string;
}

export default function PageTitle({ text }: PageTitleProps) {
  return <h1 className="page-title">{text}</h1>;
}
