type SelectionBoxProps = {
  children: React.ReactNode;
};

export function SelectionBox({ children }: SelectionBoxProps) {
  return (
    <span className="selection-box">
      {children}
      <span className="selection-box-handle" aria-hidden="true" />
    </span>
  );
}
