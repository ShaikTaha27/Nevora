interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function Button(
  props: ButtonProps,
) {
  return (
    <button
      {...props}
      className="
        bg-black
        text-white
        px-4
        py-2
        rounded
      "
    />
  );
}