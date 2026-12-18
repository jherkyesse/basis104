export interface TitleProps {
  label?: string;
}

function Title({ label = '' }: TitleProps) {
  return <div className="title">{label}</div>;
}

export default Title;
