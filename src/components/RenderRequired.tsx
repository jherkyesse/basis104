export interface RenderRequiredProps {
  required?: boolean;
}

function RenderRequired({ required = false }: RenderRequiredProps) {
  return required ? <span className="required">*</span> : null;
}

export default RenderRequired;
